import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

export const register = async (req, res) => {
  // Note: Public registration usually disabled for SaaS, used by SuperAdmin or Invite
  const { name, email, password, role, college } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashed,
    role,
    college,
  });
  res.json({ token: generateToken(user) });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  res.json({
    token: generateToken(user),
    role: user.role,
    college: user.college,
  });
};

// this is temp testing ol=nly
// export const login = async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });
//   if (!user) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   const match = await bcrypt.compare(password, user.password);
//   if (!match) {
//     return res.status(401).json({ message: "Invalid credentials" });
//   }

//   // ✅ CREATE TOKEN FIRST
//   const token = generateToken(user);

//   // ✅ THEN SET COOKIE
//   res.cookie("token", token, {
//     httpOnly: true,
//     sameSite: "lax",
//   });

//   // ✅ SEND RESPONSE
//   res.json({
//     message: "Login successful",
//     role: user.role,
//     college: user.college,
//   });
// };
