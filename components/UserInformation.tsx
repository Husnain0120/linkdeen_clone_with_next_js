import PremiumButton from '@/components/PremiumButton'; // ✅ Import naya button
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
//import { IPostDocument } from '@/mongodb/models/post.models';
import { Show } from '@clerk/nextjs';
import { currentUser } from '@clerk/nextjs/server';
import { ChevronRight, GraduationCap } from 'lucide-react';

const UserInformation = async () => {
  const user = await currentUser();

  const firstName = user?.firstName ?? 'Muhammad';
  const lastName = user?.lastName ?? 'Husnain';
  const imageUrl = user?.imageUrl;
  const fullName = [firstName, lastName].filter(Boolean).join(' ');

  return (
    <div className="space-y-3 w-full max-w-[320px]">
      {/* ═══════════ 1. PROFILE CARD ═══════════ */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Cover Banner */}
        <div className="h-16 bg-gradient-to-r from-gray-800 to-gray-900 relative flex items-center justify-end px-3">
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:10px_10px]" />
          <span className="text-white text-[9px] font-bold tracking-widest uppercase relative z-10 text-right leading-tight">
            Open to Remote & Full-Time Roles
            <br />
            <span className="text-xs">Web-Developer</span>
          </span>
        </div>

        {/* Avatar */}
        <div className="px-4">
          <div className="-mt-10 mb-2">
            <Avatar className="h-20 w-20 ring-4 ring-white shadow-sm bg-gray-100">
              <AvatarImage
                src={imageUrl}
                alt={fullName}
                className="object-cover"
              />
              <AvatarFallback className="bg-blue-600 text-white text-xl font-bold">
                {firstName?.charAt(0)}
                {lastName?.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* User Info */}
          <Show when={'signed-in'}>
            <div className="pb-4">
              <h3 className="text-[17px] font-bold text-gray-900 leading-tight truncate">
                {fullName}
              </h3>
              <p className="text-[13px] text-gray-600 mt-0.5 leading-snug line-clamp-2">
                Full Stack Web Developer | MERN & Next.js | React | Node.js |
                ...
              </p>
              <p className="text-[12px] text-gray-500 mt-1">
                Rawalpindi, Punjab
              </p>

              {/* Education */}
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                <div className="h-6 w-6 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                  <GraduationCap className="h-3.5 w-3.5 text-blue-600" />
                </div>
                <p className="text-[12px] font-medium text-gray-800 leading-tight">
                  Virtual University of Pakistan
                </p>
              </div>
            </div>
          </Show>

          <Show when={'signed-out'}>
            <div className="pb-4">
              <h3 className="text-[17px] font-bold text-gray-900 leading-tight">
                Guest User
              </h3>
              <p className="text-[12px] text-gray-500 mt-1">
                Sign in to view profile
              </p>
            </div>
          </Show>
        </div>
      </div>

      {/* ═══════════ 2. ANALYTICS CARD ═══════════ */}
      <Show when={'signed-in'}>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-3 cursor-pointer group">
            <h4 className="text-[14px] font-semibold text-gray-900">
              Analytics
            </h4>
            <ChevronRight className="h-4 w-4 text-gray-500 group-hover:text-gray-900 transition-colors" />
          </div>

          <div className="space-y-3">
            {/* Stat 1 */}
            <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 -mx-2 px-2 py-1 rounded transition-colors">
              <span className="text-[13px] text-gray-700">Profile viewers</span>
              <span className="text-[14px] font-bold text-blue-600">10</span>
            </div>
            <div className="h-px bg-gray-100" />
            {/* Stat 2 */}
            <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 -mx-2 px-2 py-1 rounded transition-colors">
              <span className="text-[13px] text-gray-700">
                Post impressions
              </span>
              <span className="text-[14px] font-bold text-blue-600">22</span>
            </div>
          </div>
        </div>

        {/* ═══════════ 3. PREMIUM CARD (Golden Button) ═══════════ */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <p className="text-[13px] text-gray-700 leading-snug mb-3">
            Use Premium to accelerate your career growth
          </p>

          {/* ✅ Aapka Golden Button */}
          <PremiumButton />
        </div>
      </Show>
    </div>
  );
};

export default UserInformation;
