'use client';

import { Show, useClerk, useUser } from '@clerk/nextjs';
import {
  Bell,
  Bookmark,
  Briefcase,
  HelpCircle,
  Home,
  LogOut,
  MessageSquare,
  Plus,
  Search,
  Settings,
  User,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/network', label: 'Network', icon: Users },
  { href: '/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/messaging', label: 'Messaging', icon: MessageSquare },
];

export default function MobileNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useUser();
  const { signOut, openSignIn, openSignUp } = useClerk();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  // Close on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleSignOut = async () => {
    setMenuOpen(false);
    try {
      await signOut();
      router.push('/');
    } catch (err) {
      toast.error('Failed to sign out');
    }
  };

  const handleNavigation = (path: string) => {
    setMenuOpen(false);
    router.push(path);
  };

  const comingSoon = (name: string) => {
    toast.info(`${name} is coming soon 🚀`);
  };

  return (
    <>
      {/* ═════════════════════════════════════════════════════════
          TOP HEADER
          ═════════════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-40 md:hidden bg-white border-b border-gray-200">
        <div className="flex items-center gap-3 px-3 h-14">
          <Link href="/" className="shrink-0" aria-label="Home">
            <div className="w-8 h-8 bg-[#0A66C2] rounded flex items-center justify-center">
              <span className="text-white font-bold text-[25px] tracking-tighter leading-none mt-0.5">
                ni
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => comingSoon('Search')}
            className="flex-1 flex items-center gap-2  bg-[#EEF3F8] px-3 py-1.5 text-left rounded-2xl"
          >
            <Search className="h-4 w-4 text-gray-600 shrink-0" />
            <span className="text-sm text-gray-600 truncate">Search</span>
          </button>

          <button
            onClick={() => router.push('/notifications')}
            className="relative h-9 w-9 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 shrink-0"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full border border-white"></span>
          </button>
        </div>
      </header>

      {/* ═════════════════════════════════════════════════════════
          BOTTOM NAVIGATION — FLOATING PILL
          ═════════════════════════════════════════════════════════ */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <div className="relative bg-white/95 backdrop-blur-md border border-gray-200 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.08)] h-14 px-2 flex items-center justify-around">
          {/* Standard Nav Items */}
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'flex items-center justify-center h-10 w-12 rounded-full transition-all duration-200',
                  isActive
                    ? 'bg-gray-100 text-black'
                    : 'text-gray-500 hover:text-black'
                )}
                aria-label={item.label}
              >
                <Icon
                  className={cn(
                    'h-[22px] w-[22px] transition-all',
                    isActive && 'stroke-[2.5]'
                  )}
                />
              </Link>
            );
          })}

          {/* Profile Avatar → opens dropdown menu */}
          <div ref={menuRef} className="relative">
            <button
              onClick={() => setMenuOpen(v => !v)}
              className={cn(
                'flex items-center justify-center h-10 w-12 rounded-full transition-all duration-200',
                menuOpen ? 'bg-gray-100' : 'hover:bg-gray-50'
              )}
              aria-label="Profile menu"
              aria-expanded={menuOpen}
            >
              <Show when="signed-in">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={user?.imageUrl} />
                  <AvatarFallback className="bg-[#0A66C2] text-white text-[10px]">
                    {user?.firstName?.[0]}
                  </AvatarFallback>
                </Avatar>
              </Show>
              <Show when="signed-out">
                <User className="h-[22px] w-[22px] text-gray-500" />
              </Show>
            </button>

            {/* ═══════ DROPDOWN MENU ═══════ */}
            {menuOpen && (
              <div
                className="absolute bottom-full right-0 mb-3 w-64 bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200"
                role="menu"
              >
                {/* 1. User Info Header */}
                <Show when="signed-in">
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3 bg-gray-50/60">
                    <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                      <AvatarImage src={user?.imageUrl} />
                      <AvatarFallback className="bg-[#0A66C2] text-white text-sm font-semibold">
                        {user?.firstName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">
                        {user?.firstName} {user?.lastName}
                      </p>
                      <button
                        onClick={() => handleNavigation('/static_profile')}
                        className="text-xs font-semibold text-[#0A66C2] hover:underline"
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                </Show>

                {/* 2. Main Action Items */}
                <div className="py-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      window.dispatchEvent(new Event('open-create-post'));
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-blue-600 hover:bg-gray-50 transition-colors"
                  >
                    <Plus className="h-[18px] w-[18px]" />
                    <span className="text-sm font-semibold">Create a post</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigation('/saved')}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Bookmark className="h-[18px] w-[18px] text-gray-500" />
                    <span className="text-sm font-medium">Saved items</span>
                  </button>
                </div>

                {/* 3. Settings & Support */}
                <div className="border-t border-gray-100 py-1">
                  <button
                    type="button"
                    onClick={() => handleNavigation('/settings/privacy')}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Settings className="h-[18px] w-[18px] text-gray-500" />
                    <span className="text-sm font-medium">
                      Settings & Privacy
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigation('/help')}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <HelpCircle className="h-[18px] w-[18px] text-gray-500" />
                    <span className="text-sm font-medium">Help Center</span>
                  </button>
                </div>

                {/* 4. Sign Out / Auth Buttons */}
                <Show when="signed-in">
                  <div className="border-t border-gray-100 py-1">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="h-[18px] w-[18px]" />
                      <span className="text-sm font-medium">Sign out</span>
                    </button>
                  </div>
                </Show>

                <Show when="signed-out">
                  <div className="border-t border-gray-100 p-3 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        openSignIn();
                      }}
                      className="w-full h-9 rounded-full border border-[#0A66C2] text-[#0A66C2] text-sm font-semibold hover:bg-blue-50 transition-colors"
                    >
                      Sign in
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        openSignUp();
                      }}
                      className="w-full h-9 rounded-full bg-[#0A66C2] text-white text-sm font-semibold hover:bg-[#004182] transition-colors"
                    >
                      Join now
                    </button>
                  </div>
                </Show>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
