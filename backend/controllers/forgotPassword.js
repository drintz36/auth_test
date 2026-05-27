import User from "../models/User.js";
import OTP from "../models/OTP.js";
import { sendEmail } from "../utils/sendEmail.js"
import { generateOTP } from "../utils/auth.js";

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({
        where: {
            email
        }
    })
    
    if(!user){
        return res.status(400).json({
            message: "User not found"
        });
    }

    const code = Math.floor(100000 + Math.random() * 900000);

    await OTP.create({
      code: code,
      UserId: user.id,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

   await sendEmail(email, code);

    res.json({
      message: "OTP sent successfully",
    });
  } catch (error) {
    res.status(500).json({
        message: error.message
    });
  }
};
