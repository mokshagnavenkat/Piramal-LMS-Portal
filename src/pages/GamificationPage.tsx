import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  BarChart2,
  BookOpen,
  Crown,
  Gift,
  Maximize2,
  Power,
  Shield,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { Avatar } from '../components/Avatar';

const DOCK_ITEMS = [
  { id: 'trophies', label: 'Trophies', icon: Trophy, desc: 'You have earned 14 learning trophies this year.' },
  { id: 'badges', label: 'Badges', icon: Award, desc: '9 skill & compliance badges unlocked across 4 tracks.' },
  { id: 'club', label: 'Club Tier', icon: Crown, desc: 'Grand Master Club (Top 1% of learners).' },
  { id: 'leaderboard', label: 'Rankings', icon: BarChart2, desc: 'Currently Rank #1 overall in your organization.' },
  { id: 'rewards', label: 'Rewards', icon: Gift, desc: 'Redeemable points wallet synced with Reward Points.' },
  { id: 'rules', label: 'Rule Book', icon: BookOpen, desc: 'Earn +100 pts per E-Learning, +250 pts per Assessment pass.' },
  { id: 'quests', label: 'Quests', icon: Sparkles, desc: 'Complete 2 mandatory modules in Dec 2026 for +500 bonus pts!' },
];

export const GamificationPage: React.FC = () => {
  const { user } = useLMS();
  const navigate = useNavigate();
  const [activeDock, setActiveDock] = useState<(typeof DOCK_ITEMS)[number] | null>(null);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div
      className="fixed inset-0 w-screen h-screen overflow-hidden select-none bg-[#1b2430]"
      style={{
        backgroundImage: 'url(/images/gamification-lounge.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
      }}
    >
      {/* Subtle top & bottom gradient scrims for crisp readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/60 pointer-events-none" />

      {/* Top Center Banner */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 z-20">
        <div className="px-7 py-2 rounded-full bg-gradient-to-r from-[#8b0000] via-[#b91c1c] to-[#8b0000] border-2 border-[#f5c451] shadow-xl flex items-center gap-2.5 text-white">
          <Crown className="w-5 h-5 text-[#f5c451]" />
          <span className="font-display font-bold tracking-widest text-[15px] sm:text-[18px] whitespace-nowrap">
            GRAND MASTER CLUB
          </span>
          <Crown className="w-5 h-5 text-[#f5c451]" />
        </div>
      </div>

      {/* Top Right Controls Pill */}
      <div className="absolute top-5 right-5 z-20 flex items-center gap-1.5 bg-[#1a5799]/95 border border-white/30 rounded-full px-2 py-1.5 shadow-lg backdrop-blur">
        <button
          type="button"
          onClick={toggleFullscreen}
          className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          title="Toggle Fullscreen"
          aria-label="Toggle Fullscreen"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => navigate('/mydashboard')}
          className="w-8 h-8 rounded-full bg-[#dc3545] hover:bg-[#b02a37] flex items-center justify-center text-white transition-colors"
          title="Exit Gamification"
          aria-label="Exit Gamification"
        >
          <Power className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Left Profile + House Badge */}
      <div className="absolute bottom-5 left-5 z-20 flex items-center gap-3 bg-black/65 border border-white/25 backdrop-blur-md rounded-2xl px-4 py-2.5 text-white shadow-xl">
        <Avatar initials="AS" size="lg" illustrated className="ring-2 ring-[#f5c451]" />
        <div>
          <div className="text-[10px] font-bold tracking-widest text-[#f5c451] uppercase">
            Welcome
          </div>
          <div className="text-[15px] font-bold leading-tight">{user.name}</div>
          <span className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#b91c1c] text-[10px] font-bold tracking-wider uppercase">
            <Shield className="w-3 h-3" />
            {user.house}
          </span>
        </div>
      </div>

      {/* Bottom Center 7-Icon Radial Dock */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden md:flex items-center gap-2 bg-black/60 border border-white/25 backdrop-blur-md px-4 py-2 rounded-full shadow-2xl">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeDock?.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveDock(item)}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
                active
                  ? 'bg-[#f5c451] text-[#1f2429] shadow-lg'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
              title={item.label}
              aria-label={item.label}
            >
              <Icon className="w-5 h-5" />
            </button>
          );
        })}
      </div>

      {/* Bottom Right Points Pill */}
      <div className="absolute bottom-5 right-5 z-20 bg-gradient-to-r from-[#1a5799] to-[#236eb6] border-2 border-[#f5c451] rounded-full px-5 py-2.5 text-white shadow-xl text-center">
        <div className="text-[10px] font-bold tracking-widest text-[#f5c451] uppercase leading-none">
          Points
        </div>
        <div className="text-[20px] font-bold leading-tight mt-0.5">
          {user.points.toLocaleString()}
        </div>
      </div>

      {/* Dock Detail Popover */}
      {activeDock && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 w-[320px] max-w-[90vw] bg-[#1b2430]/95 border border-[#f5c451]/60 backdrop-blur-md text-white rounded-2xl p-4 shadow-2xl">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2 font-bold text-[#f5c451]">
              <activeDock.icon className="w-4 h-4" />
              {activeDock.label}
            </div>
            <button
              type="button"
              onClick={() => setActiveDock(null)}
              className="p-1 rounded hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-gray-200 leading-relaxed">{activeDock.desc}</p>
        </div>
      )}
    </div>
  );
};
