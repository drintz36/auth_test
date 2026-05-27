import express from 'express';
import { protect } from '../middleware/auth.js'
import { register, login, verifyOTP } from '../controllers/authControllers.js';
import { cookieOptions } from '../utils/auth.js';
import { resetPassword } from '../controllers/resetPassword.js';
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

export default router;

