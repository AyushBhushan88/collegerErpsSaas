import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import User from "../models/User.js";
import Fee from "../models/Fee.js";

const renderTemplate = (filePath, data) => {
  let html = fs.readFileSync(filePath, "utf-8");
  Object.keys(data).forEach((key) => {
    html = html.replaceAll(`{{${key}}}`, data[key]);
  });
  return html;
};

// 💰 Fee Receipt

export const generateFeeReceipt = async (req, res) => {
  try {
    const { receiptNo } = req.params;

    const fee = await Fee.findOne({
      receiptNo,
      college: req.user.college,
    }).populate("student");

    // ✅ Check that fee and student exist
    if (!fee || !fee.student) {
      return res.status(404).json({ message: "Receipt or student not found" });
    }

    // 🔐 Student can only access own receipt
    if (
      req.user.role === "STUDENT" &&
      fee.student._id?.toString() !== req.user._id?.toString()
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // ✅ Safe template fields
    const html = renderTemplate(path.join("templates", "fee-receipt.html"), {
      studentName: fee.student?.name || "N/A",
      rollNo: fee.student?.rollNo || "N/A",
      branch: fee.student?.branch || "N/A",
      semester: fee.semester || "N/A",
      amount: fee.amount?.toString() || "N/A",
      receiptNo: fee.receiptNo || "N/A",
      paymentMode: fee.paymentMode || "N/A",
      paymentDate: fee.paymentDate ? fee.paymentDate.toDateString() : "N/A",
    });

    await page.setContent(html);
    const pdf = await page.pdf({ format: "A4" });

    await browser.close();

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=fee-${receiptNo}.pdf`,
    });

    res.send(pdf);
  } catch (error) {
    console.error("Fee PDF Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

/* ---------- 🎓 STUDENT ID CARD ---------- */
export const generateStudentIdCard = async (req, res) => {
  try {
    const { userId } = req.params;

    // ✅ Ensure req.user exists
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Unauthorized: User not found" });
    }

    // 🔐 STUDENT can only access own ID
    if (req.user.role === "STUDENT" && req.user._id.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "You can only download your own ID card" });
    }

    const student = await User.findById(userId);

    if (!student || student.role !== "STUDENT") {
      return res.status(404).json({ message: "Student not found" });
    }

    // ✅ Auto-generate studentId if missing
    if (!student.studentId) {
      student.studentId =
        "STU" + student._id.toString().slice(-6).toUpperCase();
      await student.save();
    }

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    const html = renderTemplate(path.join("templates", "student-id.html"), {
      name: student.name || "N/A",
      studentId: student.studentId || "N/A",
      rollNo: student.rollNo || "N/A",
      branch: student.branch || "N/A",
      year: student.year?.toString() || "N/A",
      email: student.email || "N/A",
    });

    await page.setContent(html);
    const pdf = await page.pdf({ width: "350px", height: "220px" });

    await browser.close();

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=student-id.pdf",
    });

    res.send(pdf);
  } catch (error) {
    console.error("Student ID Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

/* ---------- 🧑‍🏫 FACULTY ID CARD ---------- */
export const generateFacultyIdCard = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Unauthorized: User not found" });
    }

    // 🔐 FACULTY can only access own ID
    if (req.user.role === "FACULTY" && req.user._id.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "You can only download your own ID card" });
    }

    const faculty = await User.findById(userId);

    if (!faculty || faculty.role !== "FACULTY") {
      return res.status(404).json({ message: "Faculty not found" });
    }

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    const html = renderTemplate(path.join("templates", "faculty-id.html"), {
      name: faculty.name || "N/A",
      facultyId: faculty.facultyId || "N/A",
      department: faculty.department || "N/A",
      designation: faculty.designation || "N/A",
      email: faculty.email || "N/A",
    });

    await page.setContent(html);
    const pdf = await page.pdf({ width: "350px", height: "220px" });

    await browser.close();

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=faculty-id.pdf",
    });

    res.send(pdf);
  } catch (error) {
    console.error("Faculty ID Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
