import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import facultyRoutes from "./routes/facultyRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import superAdminRoutes from "./routes/superAdminRoutes.js";
import errorHandler from "./middleware/errorMiddleware.js";
import pdfRoutes from "./routes/pdf.routes.js";
// import superAdminRoutes from "./routes/superAdmin.routes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/super", superAdminRoutes);
app.use("/api/pdf", pdfRoutes);
app.use("/api/superadmin", superAdminRoutes);

app.get("/test", (req, res) => {
  res.send("Server is working!");
});
// console.log("DB:", mongoose.connection.name);

app.use(errorHandler);

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
