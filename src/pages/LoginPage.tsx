import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { BrandLogo } from '../components/BrandLogo';
import { DEMO_DEFAULT_PASSWORD } from '../utils/auth';

export const LoginPage: React.FC = () => {
  const { login } = useLMS();
  const navigate = useNavigate();

  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touchedUser, setTouchedUser] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouchedUser(true);
    if (!userId.trim()) {
      setError('Please enter the user id');
      return;
    }
    if (!password) {
      setError('Please enter the password');
      return;
    }
    const result = login(userId, password);
    if (!result.ok) {
      setError(result.error || 'Invalid User ID or password.');
      return;
    }
    setError('');
    navigate('/mydashboard');
  };

  return (
    <div className="min-h-screen w-full login-backdrop relative flex items-center justify-center md:justify-end md:pr-[100px] lg:pr-[130px] pb-10">
      <div className="w-[300px] z-10 flex flex-col items-center">
        {/* White floating login card matching live portal geometry */}
        <div className="w-full bg-white rounded-[20px] px-[15px] pt-[24px] pb-[15px] shadow-[0_8px_30px_rgba(0,0,0,0.12)] md:shadow-none">
          <div className="h-[65px] flex items-center justify-center">
            <BrandLogo size="md" />
          </div>

          <h1 className="text-[16px] xl:text-[18px] font-normal text-[#333333] text-center leading-snug mt-[10px] mb-[14px] pb-[10px] border-b border-[#f1f1f1]">
            Empowered Learning Experience Platform
          </h1>

          <form onSubmit={handleSubmit} noValidate className="px-[10px] pt-[8px] pb-[28px]">
            {/* User ID */}
            <div className="mb-4">
              <div
                className={`flex items-center h-[38px] rounded-[5px] border bg-white overflow-hidden ${
                  touchedUser && !userId.trim()
                    ? 'border-[#cacbcc] border-l-[3px] border-l-[#a94442]'
                    : 'border-[#cacbcc]'
                }`}
              >
                <span className="w-[34px] h-full flex items-center justify-center text-[#cacbcc]">
                  <User className="w-4 h-4 fill-current" />
                </span>
                <input
                  id="userid"
                  name="username"
                  type="text"
                  autoComplete="off"
                  value={userId}
                  onBlur={() => setTouchedUser(true)}
                  onChange={(e) => {
                    setUserId(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="User ID"
                  className="flex-1 h-full px-2 text-[14px] text-black placeholder:text-[#536c79] focus:outline-none"
                />
              </div>
              {touchedUser && !userId.trim() && (
                <div className="text-[#ca2f22] text-[12.5px] font-normal mt-1">
                  Please enter the user id
                </div>
              )}
            </div>

            {/* Password */}
            <div className="mb-5">
              <div className="flex items-center h-[38px] rounded-[5px] border border-[#cacbcc] bg-white overflow-hidden relative">
                <span className="w-[34px] h-full flex items-center justify-center text-[#cacbcc]">
                  <Lock className="w-4 h-4 fill-current" />
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="off"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Password"
                  className="flex-1 h-full px-2 pr-8 text-[14px] text-black placeholder:text-[#536c79] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label="Show Hide Password"
                  className="absolute right-2.5 text-[#777] hover:text-[#333]"
                >
                  {showPassword ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
              </div>
              {error && userId.trim() && (
                <div className="text-[#ca2f22] text-[12px] font-medium mt-1.5" role="alert">
                  {error}
                </div>
              )}
            </div>

            {/* Primary Login Button */}
            <button
              id="loginButton"
              type="submit"
              className="w-full h-[35px] bg-[#e85c0f] hover:bg-[#d1510b] border border-[#e85c0f] text-white font-semibold text-[13px] tracking-wide rounded-[20px] transition-colors"
            >
              LOGIN
            </button>

            <div className="mt-3 p-2 rounded-lg bg-[#f6f8fb] border border-[#e5e9f0] text-[10.5px] font-normal text-[#525d69] space-y-0.5 leading-snug">
              <div className="font-semibold text-[#333]">Demo Accounts (pwd: {DEMO_DEFAULT_PASSWORD})</div>
              <div>Admin: <span className="font-mono">EMP10042</span></div>
              <div>Manager: <span className="font-mono">EMP10085</span> • Learner: <span className="font-mono">EMP10112</span></div>
              <div className="text-[#6c757d]">Or sign in with any user created in Admin.</div>
            </div>
          </form>

          <div className="text-center pb-2">
            <Link
              to="/password-assistance"
              className="text-[13.5px] font-medium text-[#187ba0] hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
        </div>

        {/* Google Play Badge */}
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2.5 bg-black text-white px-4 py-2 rounded-lg border border-white/25 hover:bg-neutral-900 transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
            <path d="M3.6 2.1C3.2 2.4 3 3 3 3.7v16.6c0 .7.2 1.3.6 1.6l9.6-9.9L3.6 2.1z" fill="#00d2ff" />
            <path d="M16.5 15.2l-3.3-3.2 3.3-3.2 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1z" fill="#ffce00" />
            <path d="M16.5 8.8L13.2 12 3.6 2.1c.4-.3 1-.3 1.7.1l11.2 6.6z" fill="#00f076" />
            <path d="M13.2 12l3.3 3.2-11.2 6.6c-.7.4-1.3.4-1.7.1L13.2 12z" fill="#ff3a44" />
          </svg>
          <div className="text-left leading-tight">
            <div className="text-[9px] uppercase tracking-wider opacity-80">Get it on</div>
            <div className="text-[14px] font-semibold">Google Play</div>
          </div>
        </a>
      </div>

      {/* Fixed dark translucent bottom footer */}
      <footer className="fixed bottom-0 left-0 right-0 min-h-[24px] px-4 lg:px-10 py-1 bg-[#211f1fcc] border-t border-[#c2cfd6] text-white text-[11.5px] flex flex-wrap items-center justify-between gap-2 z-20">
        <span>© 2026 Powered by Enthral.ai (Local UI Replica)</span>
        <span className="hidden md:inline opacity-90">
          Send your queries to support[at]enthralltech-support[dot]freshdesk[dot]com
        </span>
        <a
          href="https://www.enthral.ai/privacy-policy/"
          target="_blank"
          rel="noreferrer"
          className="hover:underline"
        >
          Privacy Policy
        </a>
      </footer>
    </div>
  );
};
