import jwt from 'jsonwebtoken';
import { nanoid } from 'nanoid';
import { User } from '../models/User.js';
import { createTransport } from '../config/email.js';

function signToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'devsecret', {
    expiresIn: '7d'
  });
}

export async function sendOtp(req, res, next) {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email required' });

    let user = await User.findOne({ email });
    if (!user) user = await User.create({ email });

    const otp = (Math.floor(100000 + Math.random() * 900000)).toString();
    user.otpCode = otp;
    user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    const transporter = createTransport();
    await transporter.sendMail({
      to: email,
      from: process.env.MAIL_FROM || 'no-reply@price-compare.local',
      subject: 'Your Verification Code',
      text: `Your OTP is ${otp}. It is valid for 10 minutes.`
    });

    res.json({ message: 'OTP sent' });
  } catch (err) {
    next(err);
  }
}

export async function verifyOtp(req, res, next) {
  try {
    const { email, otp, password } = req.body;
    if (!email || !otp) return res.status(400).json({ message: 'Email and OTP required' });
    const user = await User.findOne({ email });
    if (!user || !user.otpCode) return res.status(400).json({ message: 'Invalid OTP' });
    if (user.otpCode !== otp) return res.status(400).json({ message: 'Invalid OTP' });
    if (user.otpExpiresAt && user.otpExpiresAt < new Date()) return res.status(400).json({ message: 'OTP expired' });

    if (password) {
      await user.setPassword(password);
    }

    user.isVerified = true;
    user.otpCode = undefined;
    user.otpExpiresAt = undefined;
    await user.save();

    const token = signToken(user._id);
    res.json({ token, user: { id: user._id, email: user.email } });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const valid = await user.validatePassword(password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
    const token = signToken(user._id);
    res.json({ token, user: { id: user._id, email: user.email } });
  } catch (err) {
    next(err);
  }
}


