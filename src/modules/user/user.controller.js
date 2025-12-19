import { User } from "../../../db/models/user.js";
import jwt from "jsonwebtoken";

const registerUser = async (req, res) => {
  const { fullName, mobile } = req.body;
  try {
  
    const user = await User.create({ fullName, mobile });

    
    const token = jwt.sign(
      { id: user.id, mobile: user.mobile },
      process.env.JWT_SECRET || "task", 
      { expiresIn: "7d" } 
    );

    res.status(201).json({ success: true, user:{ id: user.id, fullName: user.fullName}, token });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};



const loginUser = async (req, res) => {
  const { mobile } = req.body;

  try {

    let user = await User.findOne({ where: { mobile } });
    if (!user) {
      user = await User.create({ mobile, fullName: "User" });
    }

    const token = jwt.sign(
      { id: user.id, mobile: user.mobile },
      process.env.JWT_SECRET||"task",
      { expiresIn: "7d" }
    );

    res.status(200).json({ success: true, user:{ id: user.id, fullName: user.fullName}, token });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};


const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json({ success: true, users });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

export { registerUser, getAllUsers ,loginUser };
