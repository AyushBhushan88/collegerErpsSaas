import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import QRCode from "qrcode"; // <--- Imported
import User from "../models/User.js";
import Fee from "../models/Fee.js";

// --- SINGLETON BROWSER CONFIGURATION ---
let browserInstance = null;

const getBrowser = async () => {
  if (!browserInstance || !browserInstance.isConnected()) {
    browserInstance = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
  }
  return browserInstance;
};

/* ---------- 💰 FEE RECEIPT ---------- */
export const generateFeeReceipt = async (req, res) => {
  let page;
  try {
    const { receiptNo } = req.params;
    const fee = await Fee.findOne({
      receiptNo,
      college: req.user.college,
    }).populate("student");

    if (!fee) return res.status(404).json({ message: "Receipt not found" });

    // GST Calculations
    const total = fee.amount;
    const base = (total / 1.18).toFixed(2);
    const gstTotal = (total - base).toFixed(2);

    const browser = await getBrowser();
    page = await browser.newPage();

    const templatePath = path.resolve(
      process.cwd(),
      "templates",
      "fee-receipt.html"
    );
    let html = fs.readFileSync(templatePath, "utf-8");

    const data = {
      collegeName: req.user.collegeName || "CAMPUS ERP INSTITUTE",
      receiptNo: fee.receiptNo,
      date: new Date(fee.paymentDate).toLocaleDateString("en-IN"),
      studentName: fee.student.name,
      rollNo: fee.student.rollNo,
      branch: fee.student.branch,
      semester: fee.semester,
      baseAmount: base,
      cgst: (gstTotal / 2).toFixed(2),
      sgst: (gstTotal / 2).toFixed(2),
      totalAmount: total.toFixed(2),
      amountInWords: fee.amountInWords || "N/A",
    };

    Object.keys(data).forEach((key) => {
      html = html.replace(new RegExp(`{{${key}}}`, "g"), data[key]);
    });

    await page.setContent(html, { waitUntil: "networkidle0" });
    const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename=${receiptNo}.pdf`,
      "Content-Length": pdfBuffer.length,
    });

    return res.send(Buffer.from(pdfBuffer));
  } catch (error) {
    console.error("PDF Export Error:", error);
    res.status(500).send("Error generating PDF");
  } finally {
    if (page) await page.close();
  }
};

/* ---------- 🎓 STUDENT ID CARD (With QR) ---------- */
export const generateStudentIdCard = async (req, res) => {
  let page;
  try {
    const { userId } = req.params;
    const student = await User.findById(userId);
    if (!student) return res.status(404).json({ message: "Student not found" });

    const browser = await getBrowser();
    page = await browser.newPage();

    // 1. Generate QR Code
    const qrData = JSON.stringify({
      id: student.studentId,
      roll: student.rollNo,
      name: student.name,
    });
    const qrCodeImage = await QRCode.toDataURL(qrData);

    // 2. Get Template
    const templatePath = path.resolve(
      process.cwd(),
      "templates",
      "student-id.html"
    );
    let html = fs.readFileSync(templatePath, "utf-8");

    // 3. Data Injection
    const data = {
      name: student.name || "N/A",
      studentId: student.studentId || "N/A",
      rollNo: student.rollNo || "N/A",
      branch: student.branch || "N/A",
      year: student.year || "N/A",
      email: student.email || "N/A",
      qrCode: qrCodeImage, // <--- Inject QR Base64
    };

    Object.keys(data).forEach((key) => {
      html = html.replace(new RegExp(`{{${key}}}`, "g"), data[key]);
    });

    await page.setContent(html, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      width: "350px",
      height: "220px",
      printBackground: true,
    });

    console.log(`✅ Student PDF Generated: ${pdfBuffer.length} bytes`);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "inline; filename=id-card.pdf");
    return res.send(Buffer.from(pdfBuffer));
  } catch (error) {
    console.error("❌ PDF Error:", error.message);
    if (!res.headersSent) res.status(500).json({ error: error.message });
  } finally {
    if (page) await page.close();
  }
};

/* ---------- 🧑‍🏫 FACULTY ID CARD (With QR) ---------- */
export const generateFacultyIdCard = async (req, res) => {
  let page;
  try {
    const { userId } = req.params;

    const faculty = await User.findById(userId);
    if (!faculty || faculty.role !== "FACULTY") {
      return res.status(404).json({ message: "Faculty member not found" });
    }

    const browser = await getBrowser();
    page = await browser.newPage();

    // 1. Generate QR Code
    const qrCodeImage = await QRCode.toDataURL(`FACULTY:${faculty.facultyId}`);

    // 2. Read Template
    const templatePath = path.resolve(
      process.cwd(),
      "templates",
      "faculty-id.html"
    );
    let html = fs.readFileSync(templatePath, "utf-8");

    // 3. Inject Data
    const dataMap = {
      name: faculty.name || "N/A",
      facultyId:
        faculty.facultyId ||
        `FAC-${faculty._id.toString().slice(-4).toUpperCase()}`,
      department: faculty.department || "N/A",
      designation: faculty.designation || "N/A",
      email: faculty.email || "N/A",
      joiningDate: faculty.joiningDate
        ? new Date(faculty.joiningDate).toLocaleDateString()
        : "N/A",
      qrCode: qrCodeImage, // <--- Inject QR Base64
    };

    Object.keys(dataMap).forEach((key) => {
      html = html.replace(new RegExp(`{{${key}}}`, "g"), dataMap[key]);
    });

    await page.setContent(html, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      width: "240px",
      height: "380px",
      printBackground: true,
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `inline; filename=faculty-${userId}.pdf`
    );

    console.log(`✅ Faculty PDF Generated: ${pdfBuffer.length} bytes`);
    return res.send(Buffer.from(pdfBuffer));
  } catch (error) {
    console.error("❌ Faculty PDF Error:", error.message);
    if (!res.headersSent) res.status(500).json({ error: error.message });
  } finally {
    if (page) await page.close();
  }
};

/// THIS ORIginal withou QR COde

// import puppeteer from "puppeteer";
// import fs from "fs";
// import path from "path";
// import User from "../models/User.js";
// import Fee from "../models/Fee.js";

// // --- SINGLETON BROWSER CONFIGURATION ---
// let browserInstance = null;

// const getBrowser = async () => {
//   if (!browserInstance || !browserInstance.isConnected()) {
//     browserInstance = await puppeteer.launch({
//       headless: "new",
//       args: ["--no-sandbox", "--disable-setuid-sandbox"],
//     });
//   }
//   return browserInstance;
// };

// // --- TEMPLATE ENGINE HELPER ---
// const renderTemplate = (templateName, data) => {
//   try {
//     const filePath = path.join(
//       process.cwd(),
//       "templates",
//       `${templateName}.html`
//     );
//     if (!fs.existsSync(filePath))
//       throw new Error(`Template ${templateName} not found at ${filePath}`);

//     let html = fs.readFileSync(filePath, "utf-8");

//     // Replace all {{key}} with actual data
//     Object.keys(data).forEach((key) => {
//       const value =
//         data[key] === undefined || data[key] === null ? "N/A" : data[key];
//       html = html.replaceAll(`{{${key}}}`, value);
//     });
//     return html;
//   } catch (error) {
//     console.error("Template Rendering Error:", error);
//     throw error;
//   }
// };

// /* ---------- 💰 FEE RECEIPT ---------- */
// export const generateFeeReceipt = async (req, res) => {
//   let page;
//   try {
//     const { receiptNo } = req.params;

//     // 1. Fetch data with Student details populated
//     const fee = await Fee.findOne({
//       receiptNo,
//       college: req.user.college,
//     }).populate("student");
//     if (!fee) return res.status(404).json({ message: "Receipt not found" });

//     // 2. Perform GST Math
//     const total = fee.amount;
//     const base = (total / 1.18).toFixed(2);
//     const gstTotal = (total - base).toFixed(2);

//     const browser = await getBrowser();
//     page = await browser.newPage();

//     // 3. Prepare Template
//     const templatePath = path.resolve(
//       process.cwd(),
//       "templates",
//       "fee-receipt.html"
//     );
//     let html = fs.readFileSync(templatePath, "utf-8");

//     const data = {
//       collegeName: req.user.collegeName || "CAMPUS ERP INSTITUTE",
//       receiptNo: fee.receiptNo,
//       date: new Date(fee.paymentDate).toLocaleDateString("en-IN"),
//       studentName: fee.student.name,
//       rollNo: fee.student.rollNo,
//       branch: fee.student.branch,
//       semester: fee.semester,
//       baseAmount: base,
//       cgst: (gstTotal / 2).toFixed(2),
//       sgst: (gstTotal / 2).toFixed(2),
//       totalAmount: total.toFixed(2),
//       amountInWords: fee.amountInWords,
//     };

//     // Inject data into HTML
//     Object.keys(data).forEach((key) => {
//       html = html.replace(new RegExp(`{{${key}}}`, "g"), data[key] || "N/A");
//     });

//     // 4. Puppeteer Magic
//     await page.setContent(html, { waitUntil: "networkidle0" });
//     const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });

//     res.set({
//       "Content-Type": "application/pdf",
//       "Content-Disposition": `inline; filename=${receiptNo}.pdf`,
//       "Content-Length": pdfBuffer.length,
//     });

//     return res.send(Buffer.from(pdfBuffer));
//   } catch (error) {
//     console.error("PDF Export Error:", error);
//     res.status(500).send("Error generating PDF");
//   } finally {
//     if (page) await page.close();
//   }
// };

// /* ---------- 🎓 STUDENT ID CARD ---------- */
// /* ---------- 🎓 STUDENT ID CARD ---------- */
// export const generateStudentIdCard = async (req, res) => {
//   let page;
//   try {
//     const { userId } = req.params;
//     const student = await User.findById(userId);
//     if (!student) return res.status(404).json({ message: "Student not found" });

//     const browser = await getBrowser();
//     page = await browser.newPage();

//     // 1. Get Template
//     const templatePath = path.resolve(
//       process.cwd(),
//       "templates",
//       "student-id.html"
//     );
//     let html = fs.readFileSync(templatePath, "utf-8");

//     // 2. Data Injection
//     const data = {
//       name: student.name || "N/A",
//       studentId: student.studentId || "N/A",
//       rollNo: student.rollNo || "N/A",
//       branch: student.branch || "N/A",
//       year: student.year || "N/A",
//       email: student.email || "N/A",
//     };

//     Object.keys(data).forEach((key) => {
//       html = html.replace(new RegExp(`{{${key}}}`, "g"), data[key]);
//     });

//     // 3. Set Content
//     await page.setContent(html, { waitUntil: "networkidle0" });

//     // 4. GENERATE PDF (Crucial: Must have 'await')
//     const pdfBuffer = await page.pdf({
//       width: "350px",
//       height: "220px",
//       printBackground: true,
//     });

//     // 5. VALIDATION CHECK
//     if (!pdfBuffer || !(pdfBuffer instanceof Uint8Array)) {
//       throw new Error("Puppeteer failed to generate a valid PDF Buffer.");
//     }

//     console.log(`✅ PDF Generated: ${pdfBuffer.length} bytes`);

//     // 6. SEND RESPONSE
//     res.setHeader("Content-Type", "application/pdf");
//     res.setHeader("Content-Disposition", "inline; filename=id-card.pdf");

//     return res.send(Buffer.from(pdfBuffer)); // Explicitly convert to Node.js Buffer
//   } catch (error) {
//     console.error("❌ PDF Error:", error.message);
//     if (!res.headersSent) {
//       res.status(500).json({ error: error.message });
//     }
//   } finally {
//     if (page) await page.close();
//   }
// };
// /* ---------- 🧑‍🏫 FACULTY ID CARD ---------- */
// /* ---------- 🧑‍🏫 FACULTY ID CARD ---------- */
// export const generateFacultyIdCard = async (req, res) => {
//   let page;
//   try {
//     const { userId } = req.params;

//     // 1. Fetch Faculty Data
//     const faculty = await User.findById(userId);
//     if (!faculty || faculty.role !== "FACULTY") {
//       return res.status(404).json({ message: "Faculty member not found" });
//     }

//     const browser = await getBrowser();
//     page = await browser.newPage();

//     // 2. Read Template
//     const templatePath = path.resolve(
//       process.cwd(),
//       "templates",
//       "faculty-id.html"
//     );
//     let html = fs.readFileSync(templatePath, "utf-8");

//     // 3. Inject Data
//     const dataMap = {
//       name: faculty.name || "N/A",
//       facultyId:
//         faculty.facultyId ||
//         `FAC-${faculty._id.toString().slice(-4).toUpperCase()}`,
//       department: faculty.department || "N/A",
//       designation: faculty.designation || "N/A",
//       email: faculty.email || "N/A",
//       joiningDate: faculty.joiningDate
//         ? new Date(faculty.joiningDate).toLocaleDateString()
//         : "N/A",
//     };

//     Object.keys(dataMap).forEach((key) => {
//       html = html.replace(new RegExp(`{{${key}}}`, "g"), dataMap[key]);
//     });

//     // 4. Set Content
//     await page.setContent(html, { waitUntil: "networkidle0" });

//     // 5. Generate PDF (Vertical Portrait for Faculty)
//     const pdfBuffer = await page.pdf({
//       width: "240px",
//       height: "380px",
//       printBackground: true,
//     });

//     // 6. Send Response
//     res.setHeader("Content-Type", "application/pdf");
//     res.setHeader(
//       "Content-Disposition",
//       `inline; filename=faculty-${userId}.pdf`
//     );

//     console.log(`✅ Faculty PDF Generated: ${pdfBuffer.length} bytes`);
//     return res.send(Buffer.from(pdfBuffer));
//   } catch (error) {
//     console.error("❌ Faculty PDF Error:", error.message);
//     if (!res.headersSent) {
//       res.status(500).json({ error: error.message });
//     }
//   } finally {
//     if (page) await page.close();
//   }
// };
