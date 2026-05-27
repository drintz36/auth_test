import bcrypt from "bcryptjs";
import User from "../models/User.js";
import OTP from "../models/OTP.js";

export const setNewPassword = async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        // 1. find user
        const user = await User.findOne({
            where: { email }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // 2. hash password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // 3. update password
        user.password = hashedPassword;

        await user.save();

        // 4. delete otp
        await OTP.destroy({
            where: {
                UserId: user.id
            }
        });

        res.json({
            message: "Password reset successful"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};