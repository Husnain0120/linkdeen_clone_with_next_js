import { ChevronDown, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const Widget = () => {
  return (
    // ✅ h-fit lagaya hai taaki height content ke hisaab se rahe
    <div className="w-full max-w-full space-y-3 pb-6 h-fit overflow-hidden">
      {/* ═══════════ 1. FEED CARD ═══════════ */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden w-full">
        <div className="px-2 py-1">
          <h3 className="text-[13px] font-semibold text-gray-900 mb-4">
            Add to your feed
          </h3>

          <div className="space-y-5">
            {/* OpenAI */}
            <FeedItem
              name="OpenAI"
              subtitle="Company • Research Services"
              followers="1.2M followers"
              logo={
                <svg
                  viewBox="0 0 24 24"
                  className="w-8 h-8"
                  fill="currentColor"
                >
                  <path d="M22.28 9.48a9.74 9.74 0 0 0-1.02-5.32 9.85 9.85 0 0 0-10.5-4.05 9.79 9.79 0 0 0-7.3 5.04 9.9 9.9 0 0 0-1.24 4.08 9.84 9.84 0 0 0 1.22 5.91 9.88 9.88 0 0 0 7.9 4.69 9.81 9.81 0 0 0 9.67-5.4 9.92 9.92 0 0 0 1.27-4.95zM12.01 20.9a7.72 7.72 0 0 1-4.02-1.1l.08-.46 1.66-2.6a.26.26 0 0 1 .24-.12h5.63a.26.26 0 0 1 .24.12l1.75 2.62a7.64 7.64 0 0 1-5.58 1.54zm-6.6-4.4a7.77 7.77 0 0 1-1.4-4.5 7.74 7.74 0 0 1 .5-2.8l1.73 2.62a.26.26 0 0 1 .06.26l-1.9 4.42zm7.68-11.87a7.7 7.7 0 0 1 4.07 1.17l-.1.46-1.66 2.6a.26.26 0 0 1-.24.12H9.54a.26.26 0 0 1-.24-.12L7.56 6.24a7.66 7.66 0 0 1 5.53-1.61zm5.12 5.13a7.74 7.74 0 0 1-1.43-4.5 7.74 7.74 0 0 1 .5-2.8l1.73 2.62a.26.26 0 0 1 .06.26l-1.86 4.42z" />
                </svg>
              }
            />

            {/* NVIDIA */}
            <FeedItem
              name="NVIDIA"
              subtitle="Company • Computer Hardware ..."
              followers="5.8M followers"
              logo={
                <div className="w-8 h-8 bg-[#76B900] rounded flex items-center justify-center p-1">
                  <span className="text-white text-[8px] font-extrabold tracking-widest leading-none text-center">
                    NVIDIA
                  </span>
                </div>
              }
            />

            {/* Tech Jobs Pakistan */}
            <FeedItem
              name="TECH JOBS - PAKISTAN"
              subtitle="Company • IT Services and IT Consulting"
              followers="250K followers"
              logo={
                <div className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded bg-white text-gray-800">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
              }
            />
          </div>
        </div>

        <Link
          href="/recommendations"
          className="flex items-center gap-1 px-4 py-3 text-[14px] font-semibold text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          View all recommendations
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* ═══════════ 2. SPONSORED / PREMIUM AD CARD ═══════════ */}
      <div className="bg-[#0A66C2] rounded-lg overflow-hidden relative shadow-sm h-[150px] flex w-full shrink-0">
        {/* Left Content */}
        <div className="w-[55%] p-4 flex flex-col justify-start relative z-10">
          <div className="flex items-center text-white font-bold text-[16px] mb-3">
            Ranius
            <span className="bg-white text-[#0A66C2] px-1.5 ml-1 rounded-[3px] text-[12px] pb-[1px] font-extrabold">
              ni
            </span>
          </div>

          <h2 className="text-[15px] font-extrabold text-[#F8E71C] leading-[1.1] tracking-tight">
            See <br /> who's <br /> hiring <br /> on <br /> Ranius
          </h2>
        </div>

        {/* Right Image (Curved edge) */}
        <div className="absolute right-0 top-0 bottom-0 w-[55%]">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
            alt="Professional"
            className="w-full h-full object-cover object-top"
            style={{
              borderTopLeftRadius: '60px',
              borderBottomLeftRadius: '60px',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A66C2]/10 to-transparent pointer-events-none rounded-l-[60px]" />
        </div>
      </div>

      {/* ═══════════ 3. TRENDING ON RANIUS ═══════════ */}
      {/* <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden w-full p-4 shrink-0">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="h-4 w-4 text-gray-500" />
          <h3 className="text-[15px] font-semibold text-gray-900">
            Trending on Ranius
          </h3>
        </div>
        <div className="space-y-3">
          {[
            {
              title: 'The future of AI in software engineering',
              readers: '12,450 readers',
            },
            { title: 'Remote work trends in 2026', readers: '8,210 readers' },
            {
              title: 'How to ace your next technical interview',
              readers: '5,102 readers',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 group cursor-pointer"
            >
              <span className="text-gray-400 font-bold text-sm mt-0.5">•</span>
              <div>
                <p className="text-[13px] font-semibold text-gray-800 leading-tight group-hover:text-[#0A66C2] group-hover:underline transition-colors">
                  {item.title}
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {item.readers}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div> */}

      {/* ═══════════ 4. FOOTER LINKS ═══════════ */}
      <div className="px-2 pt-2 w-full shrink-0">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] text-gray-500 font-medium">
          <Link href="/about" className="hover:text-blue-600 hover:underline">
            About
          </Link>
          <Link
            href="/accessibility"
            className="hover:text-blue-600 hover:underline"
          >
            Accessibility
          </Link>
          <Link href="/help" className="hover:text-blue-600 hover:underline">
            Help Center
          </Link>
          <Link
            href="/feedback"
            className="hover:text-blue-600 hover:underline"
          >
            Send Feedback
          </Link>

          <div className="flex items-center gap-0.5 cursor-pointer hover:text-blue-600 hover:underline">
            Privacy & Terms <ChevronDown className="h-3 w-3" />
          </div>

          <Link
            href="/ad-choices"
            className="hover:text-blue-600 hover:underline"
          >
            Ad Choices
          </Link>
          <Link
            href="/advertising"
            className="hover:text-blue-600 hover:underline"
          >
            Advertising
          </Link>

          <div className="flex items-center gap-0.5 cursor-pointer hover:text-blue-600 hover:underline">
            Business Services <ChevronDown className="h-3 w-3" />
          </div>

          <Link href="/app" className="hover:text-blue-600 hover:underline">
            Get the Ranius app
          </Link>
          <Link href="/more" className="hover:text-blue-600 hover:underline">
            More
          </Link>
        </div>

        {/* Copyright */}
        <div className="flex items-center justify-center gap-1.5 mt-3 text-[11px] text-gray-600">
          <span className="font-bold text-[#0A66C2] flex items-center text-[13px]">
            Ranius
            <span className="bg-[#0A66C2] text-white px-1 rounded-[2px] text-[9px] leading-tight ml-[2px]">
              ni
            </span>
          </span>
          <span>Ranius Corporation © 2026</span>
        </div>
      </div>
    </div>
  );
};

/* ─── Helper Component for Feed Item ─── */
function FeedItem({
  name,
  subtitle,
  followers,
  logo,
}: {
  name: string;
  subtitle: string;
  followers?: string;
  logo: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 w-full">
      {/* Left side: Logo + Text */}
      <div className="flex items-start gap-3 min-w-0">
        <div className="shrink-0 mt-0.5">{logo}</div>
        <div className="min-w-0">
          <h4 className="text-[14px] font-semibold text-gray-900 truncate w-full">
            {name}
          </h4>
          <p className="text-[12px] text-gray-500 line-clamp-2 leading-tight mt-0.5">
            {subtitle}
          </p>
          {followers && (
            <p className="text-[11px] text-gray-400 mt-1">{followers}</p>
          )}
        </div>
      </div>

      {/* Right side: Smaller Follow Button */}
      <button className="shrink-0 mt-0.5 flex items-center justify-center px-3 py-1 border border-gray-500 text-gray-600 rounded-full text-[13px] font-semibold hover:bg-gray-100 hover:border-gray-800 transition-colors">
        + Follow
      </button>
    </div>
  );
}

export default Widget;
