import mongoose from "mongoose";
import User from "./models/User.js"; // adjust path to your User model

mongoose
  .connect("mongodb://localhost:27017/collegerp")
  .then(async () => {
    const studentsWithoutId = await User.find({
      role: "STUDENT",
      $or: [{ studentId: null }, { studentId: "" }],
    });

    console.log(`Found ${studentsWithoutId.length} students without studentId`);

    for (const student of studentsWithoutId) {
      student.studentId =
        "STU" + student._id.toString().slice(-6).toUpperCase();
      await student.save();
      console.log(`Assigned studentId ${student.studentId} to ${student.name}`);
    }

    console.log("All missing studentIds have been fixed!");
    mongoose.disconnect();
  })
  .catch((err) => console.error(err));
