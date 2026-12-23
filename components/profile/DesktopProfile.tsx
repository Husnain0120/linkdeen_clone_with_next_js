'use client';

import VerifiedBadge from '@/components/premiumBadge/instagram-verified-badge';
import PremiumButton from '@/components/PremiumButton'; // ✅ Import Premium Button
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Pencil } from 'lucide-react';
import { useState } from 'react';

export default function DesktopProfile({
  isOwn = true,
  isNewUser = false,
}: {
  isOwn?: boolean;
  isNewUser?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<'posts' | 'experience'>(
    'experience'
  );

  const experiences = [
    {
      logo: 'S',
      bg: 'bg-[#635BFF]',
      title: 'Software Engineer',
      company: 'Stripe',
      type: 'Full-time',
      dates: 'Jan 2024 – Present · 1 yr',
      location: 'Karachi, Pakistan · Remote',
      current: true,
      description:
        'Building payment infrastructure APIs used by thousands of businesses. Focus areas: idempotency, webhooks, and developer experience for the Payments API. Shipped v2 of the Webhooks system that reduced customer support tickets by 40%.',
    },
    {
      logo: 'C',
      bg: 'bg-[#1DB954]',
      title: 'Software Engineer II',
      company: 'Careem',
      type: 'Full-time',
      dates: 'Jun 2022 – Dec 2023 · 1 yr 7 mos',
      location: 'Lahore, Pakistan',
      description:
        'Led frontend architecture for the Careem Pay consumer app (4M+ MAU). Migrated the app from legacy Angular to React + TypeScript, improving initial load time by 62%. Mentored 3 junior engineers.',
    },
    {
      logo: 'N',
      bg: 'bg-gray-800',
      title: 'Software Engineering Intern',
      company: 'NayaPay',
      type: 'Internship',
      dates: 'May 2021 – Aug 2021 · 4 mos',
      location: 'Karachi, Pakistan',
      description:
        'Worked on the merchant dashboard team. Built reporting views and integrated Stripe Atlas for international onboarding.',
    },
  ];

  const education = [
    {
      logo: 'N',
      bg: 'bg-[#1E40AF]',
      school: 'National University of Sciences & Technology (NUST)',
      degree: 'BS Computer Science',
      dates: '2018 – 2022',
      desc: 'Graduated with distinction. Focused on distributed systems and databases. Final year project: a distributed key-value store built in Rust.',
    },
  ];

  const certifications = [
    {
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: 'Issued Dec 2024',
      logo: 'A',
      bg: 'bg-[#FF9900]',
    },
    {
      name: 'Stripe Certified Professional Developer',
      issuer: 'Stripe',
      date: 'Issued Mar 2024',
      logo: 'S',
      bg: 'bg-[#635BFF]',
    },
  ];

  const skills = [
    'TypeScript',
    'React',
    'Node.js',
    'PostgreSQL',
    'System Design',
    'Rust',
    'Next.js',
    'Tailwind',
  ];

  const recommendations = [
    {
      name: 'Sarah Chen',
      title: 'Engineering Manager at Stripe',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
      text: "Abdullah is one of the sharpest engineers I've worked with. He has an instinct for simplifying complex systems without losing rigor. During the Webhooks v2 project, he led the design and coordinated with 4 teams.",
    },
    {
      name: 'Ahmed Raza',
      title: 'Staff Engineer at Careem',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80',
      text: 'Worked with Abdullah for 18 months on the Careem Pay app. His React migration plan was thorough and pragmatic — no rewrites, incremental delivery. Rare combination of engineering depth and product sense.',
    },
  ];

  return (
    <div className="bg-[#f4f2ed] min-h-screen pt-4 pb-20">
      <div className="max-w-[1128px] mx-auto px-4">
        {/* ═══════════ MAIN PROFILE CARD ═══════════ */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
          <div className="relative h-48 w-full bg-slate-800">
            <img
              src="https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=1600&q=80"
              alt="Cover"
              className="w-full h-full object-cover"
            />
            {isOwn && (
              <button className="absolute top-4 right-4 bg-white/95 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-700 shadow-md">
                <Pencil className="h-3.5 w-3.5 inline mr-1" /> Edit cover
              </button>
            )}
          </div>

          <div className="px-6 pb-6 relative">
            <div className="flex items-end justify-between -mt-16 mb-4">
              <div className="relative shrink-0">
                <Avatar className="h-32 w-32 aspect-square ring-[5px] ring-white shadow-lg overflow-hidden">
                  <AvatarImage
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80"
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-blue-600 text-white text-4xl font-bold">
                    AK
                  </AvatarFallback>
                </Avatar>
                {isOwn && !isNewUser && (
                  <button className="absolute bottom-1.5 right-1.5 h-9 w-9 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-md">
                    <Pencil className="h-4 w-4 text-gray-700" />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 pb-2">
                {isOwn ? (
                  <button className="px-6 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full hover:bg-blue-700 transition-colors">
                    Edit profile
                  </button>
                ) : (
                  <>
                    <button className="px-6 py-2 bg-gray-900 text-white text-sm font-semibold rounded-full">
                      Follow
                    </button>
                    <button className="px-6 py-2 bg-white border border-gray-300 text-gray-800 text-sm font-semibold rounded-full">
                      Message
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="max-w-3xl">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                  Abdullah Khan
                </h1>
                {!isNewUser && <VerifiedBadge size={24} />}
                <span className="text-sm text-gray-500 ml-1">He/Him</span>
              </div>
              <p className="text-[15px] font-semibold text-gray-900 mt-1">
                Software Engineer at Stripe
              </p>
              <p className="text-[14px] text-gray-700 mt-0.5">
                Building payment infrastructure at scale · Writing about systems
                & pragmatism
              </p>

              <div className="flex flex-wrap items-center gap-x-3 text-[13px] text-gray-500 mt-2">
                <span>Karachi, Pakistan</span>
                <span>·</span>
                <span className="text-blue-600 font-semibold hover:underline cursor-pointer">
                  847 Followers
                </span>
                <span>·</span>
                <span className="text-blue-600 font-semibold hover:underline cursor-pointer">
                  312 Following
                </span>
                <span>·</span>
                <span className="text-gray-700 font-semibold cursor-pointer">
                  14 Mutuals
                </span>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <button className="px-4 py-1.5 bg-blue-600 text-white text-sm font-semibold rounded-full">
                  Open to work
                </button>
                <button className="px-4 py-1.5 border border-gray-400 text-gray-700 text-sm font-semibold rounded-full">
                  Add profile section
                </button>
                <button className="px-4 py-1.5 border border-gray-400 text-gray-700 text-sm font-semibold rounded-full">
                  More
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════ TWO COLUMN BODY ═══════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
          {/* Main Column (Left) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Analytics
              </h2>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Profile views</p>
                  <p className="text-xl font-bold text-gray-900">1,284</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Post impressions</p>
                  <p className="text-xl font-bold text-gray-900">12,470</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Search appearances</p>
                  <p className="text-xl font-bold text-gray-900">456</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                About
              </h2>
              <p className="text-[14px] text-gray-800 leading-relaxed">
                I'm a software engineer focused on payments infrastructure and
                developer tooling. Currently at Stripe, working on APIs that
                power millions of transactions daily. Previously built frontend
                systems at Careem and spent a year at a small fintech startup. I
                write about systems design, PostgreSQL, and pragmatic
                engineering on my blog.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Experience
              </h2>
              <div className="space-y-6">
                {experiences.map((exp, i) => (
                  <div key={i} className="flex gap-4">
                    <div
                      className={`h-12 w-12 shrink-0 rounded-lg ${exp.bg} flex items-center justify-center text-white font-bold text-lg`}
                    >
                      {exp.logo}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">
                        {exp.title}
                      </h3>
                      <p className="text-sm text-gray-800">
                        {exp.company} ·{' '}
                        <span className="text-gray-500">{exp.type}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {exp.dates}
                      </p>
                      <p className="text-xs text-gray-500">{exp.location}</p>
                      <p className="text-[14px] text-gray-800 mt-2 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Education
              </h2>
              <div className="space-y-6">
                {education.map((edu, i) => (
                  <div key={i} className="flex gap-4">
                    <div
                      className={`h-12 w-12 shrink-0 rounded-lg ${edu.bg} flex items-center justify-center text-white font-bold text-lg`}
                    >
                      {edu.logo}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">
                        {edu.school}
                      </h3>
                      <p className="text-sm text-gray-800">{edu.degree}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {edu.dates}
                      </p>
                      <p className="text-[14px] text-gray-800 mt-2 leading-relaxed">
                        {edu.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Licenses & Certifications
              </h2>
              <div className="space-y-6">
                {certifications.map((cert, i) => (
                  <div key={i} className="flex gap-4">
                    <div
                      className={`h-12 w-12 shrink-0 rounded-lg ${cert.bg} flex items-center justify-center text-white font-bold text-lg`}
                    >
                      {cert.logo}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">
                        {cert.name}
                      </h3>
                      <p className="text-sm text-gray-800">{cert.issuer}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {cert.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 text-sm font-medium rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Recommendations
              </h2>
              <div className="space-y-4">
                {recommendations.map((rec, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-10 w-10 shrink-0">
                        <AvatarImage src={rec.avatar} />
                        <AvatarFallback>{rec.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {rec.name}
                        </p>
                        <p className="text-xs text-gray-600">{rec.title}</p>
                        <p className="text-[13px] text-gray-800 mt-2 italic">
                          "{rec.text}"
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar (Right) */}
          <div className="space-y-4">
            {/* ✅ Premium Card Added here for Desktop */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-sm font-bold text-gray-900 mb-1">
                Try Premium for free
              </h2>
              <p className="text-xs text-gray-500 mb-4">
                See who viewed your profile and unlock more insights.
              </p>
              <PremiumButton />
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-sm font-bold text-gray-900 mb-4">
                People also viewed
              </h2>
              <div className="space-y-4">
                {[
                  {
                    name: 'Fatima Sheikh',
                    title: 'Senior SDE at Microsoft',
                    avatar:
                      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80',
                  },
                  {
                    name: 'Ali Hassan',
                    title: 'Staff Engineer at Vercel',
                    avatar:
                      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
                  },
                  {
                    name: 'Priya Patel',
                    title: 'Product Lead at Figma',
                    avatar:
                      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80',
                  },
                ].map((person, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Avatar className="h-10 w-10 shrink-0">
                      <AvatarImage src={person.avatar} />
                      <AvatarFallback>{person.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {person.name}
                      </p>
                      <p className="text-xs text-gray-500 line-clamp-1">
                        {person.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-sm font-bold text-gray-900 mb-4">
                People you may know
              </h2>
              <div className="space-y-4">
                {[
                  {
                    name: 'Hina Malik',
                    title: 'EM at Shopify',
                    avatar:
                      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80',
                  },
                  {
                    name: 'Usman Iqbal',
                    title: 'Founder at Stealth',
                    avatar:
                      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80',
                  },
                ].map((person, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 shrink-0">
                      <AvatarImage src={person.avatar} />
                      <AvatarFallback>{person.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {person.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {person.title}
                      </p>
                    </div>
                    <button className="text-xs font-semibold text-blue-600 border border-blue-200 rounded-full px-3 py-1 shrink-0">
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
