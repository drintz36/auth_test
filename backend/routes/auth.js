import express from 'express';
import { protect } from '../middleware/auth.js'
import { register, login, verifyOTP } from '../controllers/authControllers.js';
import { cookieOptions } from '../utils/auth.js';
import { resetPassword } from '../controllers/resetPassword.js';
import { forgotPassword } from '../controllers/forgotPassword.js';
import { verifyForgotOTP } from '../controllers/verifyForgotOtp.js';
import { setNewPassword } from '../controllers/setNewPassword.js';
const router = express.Router();

// Register
router.post('/register', register)

// Login

router.post('/login', login)

// OTP

router.post('/verify-otp', verifyOTP)

// 
router.get('/me', protect, async (req, res) => {
    res.json(req.header)
})

// logout

router.post('/logout', (req, res) => {
    res.clearCookie('token', cookieOptions);
    res.json({message: 'Logged out successfully'})
})

// reset password

router.post('/reset-password', protect, resetPassword)

// forgot password

router.post('/forgot-password', protect, forgotPassword)

// Otp with forgot password

router.post("/verify-forgot-otp", verifyForgotOTP);

// set new password

router.post("/set-new-password", setNewPassword)

export default router;
