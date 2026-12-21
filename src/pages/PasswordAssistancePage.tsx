import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

export const PasswordAssistancePage: React.FC = () => {
  const [userId, setUserId] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim()) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen w-full login-backdrop relative flex items-center justify-center md:justify-end md:pr-[100px] lg:pr-[130px] pb-10">
      <div className="w-[320px] bg-white rounded-[20px] px-6 py-7 shadow-[0_8px_30px_rgba(0,0,0,0.12)] z-10">
        <div className="flex justify-center mb-2">
          <BrandLogo size="md" />
        </div>
        <h1 className="text-[17px] font-semibold text-[#333] text-center border-b border-[#f1f1f1] pb-2.5 mb-4">
          Password Assistance
        </h1>

        {sent ? (
          <div className="text-center space-y-3 py-3">
            <CheckCircle2 className="w-10 h-10 text-[#28a745] mx-auto" />
            <p className="text-xs text-[#495057] leading-relaxed">
              In this local replica, password reset instructions have been simulated for{' '}
              <strong>{userId}</strong>.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#187ba0] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-[#6c757d] text-center">
              Enter your registered User ID or Email ID to receive reset instructions.
            </p>
            <div className="flex items-center h-[38px] rounded-[5px] border border-[#cacbcc] bg-white overflow-hidden">
              <span className="w-[34px] h-full flex items-center justify-center text-[#cacbcc]">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="User ID or Email"
                required
                className="flex-1 h-full px-2 text-sm text-black focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full h-[36px] rounded-[20px] bg-[#e85c0f] hover:bg-[#d1510b] text-white text-xs font-semibold tracking-wide transition-colors"
            >
              SEND RESET LINK
            </button>
            <div className="text-center pt-1">
              <Link
                to="/login"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#187ba0] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
