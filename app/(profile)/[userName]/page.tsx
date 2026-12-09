'use client';

import DesktopProfile from '@/components/profile/DesktopProfile';
import MobileProfile from '@/components/profile/MobileProfile';
import { useState } from 'react';

export default function ProfilePage() {
  const [isNewUser, setIsNewUser] = useState(false);
  const [isOwn, setIsOwn] = useState(true);

  return (
    <>
      {/* ═══════════ DEV TOGGLE BAR ═══════════ */}
      <div className="fixed bottom-24 md:bottom-6 right-6 z-50 flex items-center gap-4 bg-gray-900 text-white rounded-full pl-4 pr-2 py-1.5 shadow-2xl">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold tracking-wide">
            isNewUser
          </span>
          <button
            onClick={() => setIsNewUser(v => !v)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
              isNewUser ? 'bg-emerald-500' : 'bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${isNewUser ? 'translate-x-5' : 'translate-x-1'}`}
            />
          </button>
        </div>
        <div className="h-4 w-px bg-gray-700" />
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold tracking-wide">isOwn</span>
          <button
            onClick={() => setIsOwn(v => !v)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
              isOwn ? 'bg-blue-500' : 'bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${isOwn ? 'translate-x-5' : 'translate-x-1'}`}
            />
          </button>
        </div>
      </div>

      {/* ═══════════ MOBILE VIEW ═══════════ */}
      <div className="block md:hidden">
        <MobileProfile isOwn={isOwn} isNewUser={isNewUser} />
      </div>

      {/* ═══════════ DESKTOP VIEW ═══════════ */}
      <div className="hidden md:block">
        <DesktopProfile isOwn={isOwn} isNewUser={isNewUser} />
      </div>
    </>
  );
}
