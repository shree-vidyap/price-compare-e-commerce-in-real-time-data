import { useState } from 'react';
import { api, API_BASE } from '../services/api.js';
import { useAuth } from '../store/auth.js';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('send'); // send -> verify
  const { saveAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  async function send() {
    await api.post(`${API_BASE}/api/auth/send-otp`, { email });
    setStep('verify');
    alert('OTP sent to email');
  }

  async function verify() {
    const body = { email, otp };
    if (password) body.password = password;
    const { data } = await api.post(`${API_BASE}/api/auth/verify-otp`, body);
    saveAuth(data.token, data.user);
    navigate(from);
  }

  async function loginPwd() {
    const { data } = await api.post(`${API_BASE}/api/auth/login`, { email, password });
    saveAuth(data.token, data.user);
    navigate(from);
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Login / Sign up</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 rounded border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400" placeholder="you@example.com" />
        </div>
        {step === 'send' ? (
          <div className="space-y-2">
            <button onClick={send} className="w-full px-3 py-2 rounded bg-black text-white dark:bg-white dark:text-black">Send OTP</button>
            <div className="text-center text-sm">or</div>
            <div>
              <label className="block text-sm mb-1">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 rounded border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400" placeholder="••••••••" />
              <button onClick={loginPwd} className="mt-2 w-full px-3 py-2 rounded border">Login with password</button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <label className="block text-sm mb-1">OTP</label>
              <input value={otp} onChange={(e) => setOtp(e.target.value)} className="w-full px-3 py-2 rounded border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400" placeholder="6-digit code" />
            </div>
            <div>
              <label className="block text-sm mb-1">Set password (optional)</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 rounded border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400" placeholder="Set a password for next time" />
            </div>
            <button onClick={verify} className="w-full px-3 py-2 rounded bg-black text-white dark:bg-white dark:text-black">Verify & Continue</button>
          </div>
        )}
      </div>
    </div>
  );
}


