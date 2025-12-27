import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import User from "../models/User.js";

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
    const { studentId } = req.params;

    // 🔐 STUDENT can ONLY access their own receipt
    if (req.user.role === "STUDENT") {
      if (req.user._id.toString() !== studentId) {
        return res.status(403).json({
          message: "You can only download your own fee receipt",
        });
      }
    }

    // Fetch student (same tenant guaranteed by tenantGuard)
    const student = await User.findById(studentId);

    if (!student || student.role !== "STUDENT") {
      return res.status(404).json({ message: "Student not found" });
    }

    // Now generate PDF
    const { receipt } = req.body;

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    const html = renderTemplate(
      path.join("templates", "fee-receipt.html"),
      receipt
    );

    await page.setContent(html);
    const pdf = await page.pdf({ format: "A4" });

    await browser.close();

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=fee-receipt.pdf",
    });

    res.send(pdf);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
