import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { generateToken, cookieOptions, generateOTP } from "../utils/auth.js";
import { transporter } from "../utils/sendEmail.js";
import OTP from "../models/OTP.js";
import { sendEmail } from "../utils/sendEmail.js";

// Register
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Please enter all required fields",
    });
  }
  const userExist = await User.findOne({ where: { email } });

  if (userExist) {
    return res.status(400).json({ message: "User already exist" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    username: name,
    email,
    password: hashedPassword,
  });

  const token = generateToken(newUser.id);

  res.cookie("token", token, cookieOptions);

  return res.status(201).json({
    user: newUser,
  });
};

// Login

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!password || !email) {
      return res.status(400).json({
        message: "Please provide all fields",
      });
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(400).json({
        message: "Invalid user",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid",
      });
    }

    //   const token = generateToken(user.id);

    //   res.cookie("token", token, cookieOptions);

    //   res.json({
    //     user: {
    //       id: user.id,
    //       name: user.username,
    //       email: user.email,
    //     },
    //   });
    const otp = generateOTP();

    await OTP.create({
      code: otp,
      UserId: user.id,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Your OTP Code",
      text: `Your OTP is ${otp}`,
    });

    res.json({
      message: "OTP sent",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// OTP

export const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  // finduser 

  const user = await User.findOne({
    where: { email },
  });

  // check user
  if (!user) {
    return res.status(400).json({
      message: "User not found",
    });
  }

  // find otp
  const validOTP = await OTP.findOne({
    where: {
      code: otp,
      UserId: user.id,
    },
  });

  if (!validOTP) {
    return res.status(400).json({
      message: "Invalid OTP",
    });
  }

  // expired date
  if (validOTP.expiresAt < new Date()) {
    return res.status(400).json({
      message: "OTP expired",
    });
  }

  // delete OTP after success

  await validOTP.destroy();

  // create token
  const token = generateToken(user.id);

  //   store cookie
  res.cookie("token", token, cookieOptions);

  res.json({
    message: "login success",
    user: {
      id: user.id,
      name: user.username,
      email: user.email,
    },
  });
};
