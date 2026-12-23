'use client';

import VerifiedBadge from '@/components/premiumBadge/instagram-verified-badge';
import PremiumButton from '@/components/PremiumButton'; // ✅ Import Premium Button
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  ArrowLeft,
  Camera,
  Eye,
  ImagePlus,
  Mail,
  MessageSquare,
  MoreHorizontal,
  Pencil,
  Repeat2,
  Send,
  Settings,
  ThumbsUp,
} from 'lucide-react';
import { useState } from 'react';

export default function MobileProfile({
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
        'Building payment infrastructure APIs used by thousands of businesses. Shipped v2 of the Webhooks system that reduced customer support tickets by 40%.',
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
        'Led frontend architecture for the Careem Pay consumer app (4M+ MAU). Migrated from Angular to React, improving load time by 62%.',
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
    {
      name: 'Google Cloud Associate Engineer',
      issuer: 'Google Cloud',
      date: 'Issued Sep 2023',
      logo: 'G',
      bg: 'bg-[#4285F4]',
    },
  ];

  const projects = [
    {
      name: 'Distributed KV Store',
      desc: 'Built a fault-tolerant key-value store in Rust using Raft consensus. Handles 10k+ ops/sec.',
    },
    {
      name: 'Open-Source React Hook',
      desc: 'Created useFetchState, a lightweight hook for managing API states. 500+ GitHub stars.',
    },
  ];

  const posts = [
    {
      time: '2h',
      text: 'Just shipped v2 of the Webhooks system at Stripe. Reduced customer support tickets by 40%. The secret? Idempotency keys done right, retries handled at the queue level, and a proper dead-letter system.',
      likes: 342,
      comments: 48,
      reposts: 24,
    },
    {
      time: '1d',
      text: 'The best code review I ever received was 3 words: "Why not simpler?" I scrapped 200 lines that day. Still one of my favorite engineering lessons.',
      likes: 1284,
      comments: 92,
      reposts: 187,
    },
  ];

  return (
    <div className="bg-[#f4f2ed] min-h-screen pb-24 w-full">
      {/* ═══════════ COVER ═══════════ */}
      <div className="relative h-32 w-full bg-slate-800 overflow-hidden">
        {isNewUser ? (
          <div className="w-full h-full border-2 border-dashed border-red-300 bg-red-50/40 flex items-center justify-center">
            {isOwn ? (
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-red-200 rounded-full text-xs font-semibold text-red-600 shadow-sm">
                <ImagePlus className="h-3.5 w-3.5" /> Add cover photo
              </button>
            ) : (
              <span className="text-xs text-gray-500">No cover photo</span>
            )}
          </div>
        ) : (
          <>
            <img
              src="https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=800&q=80"
              alt="Cover"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute top-0 left-0 right-0 p-3 flex items-center justify-between text-white z-10">
              <button className="p-1 hover:bg-black/20 rounded-full transition">
                <ArrowLeft className="h-6 w-6" />
              </button>
              <button className="p-1 hover:bg-black/20 rounded-full transition">
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* ═══════════ PROFILE INFO ═══════════ */}
      <div className="bg-white px-3 pb-4">
        <div className="flex items-end justify-between -mt-12 mb-3">
          <div className="relative shrink-0">
            <Avatar className="h-24 w-24 aspect-square ring-4 ring-white shadow-md bg-gray-100 overflow-hidden">
              <AvatarImage
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80"
                className="object-cover object-center w-full h-full"
              />
              <AvatarFallback className="bg-blue-600 text-white text-3xl font-bold">
                AK
              </AvatarFallback>
            </Avatar>
            {isOwn && !isNewUser && (
              <button className="absolute bottom-0 right-0 h-7 w-7 rounded-full bg-gray-200 border-2 border-white shadow-sm flex items-center justify-center">
                <Camera className="h-3.5 w-3.5 text-gray-700" />
              </button>
            )}
          </div>
          {isOwn ? (
            <div className="flex items-center gap-3 text-gray-600 pb-2 pr-1">
              <button className="hover:text-black transition">
                <Repeat2 className="h-5 w-5" />
              </button>
              <button className="hover:text-black transition">
                <Pencil className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pb-2">
              <button className="px-4 py-1.5 bg-gray-900 text-white text-xs font-semibold rounded-full">
                Follow
              </button>
              <button className="p-1.5 bg-white border border-gray-300 rounded-full">
                <MoreHorizontal className="h-4 w-4 text-gray-600" />
              </button>
            </div>
          )}
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h1 className="text-xl font-semibold text-gray-900">
              Abdullah Khan
            </h1>
            {!isNewUser && <VerifiedBadge size={18} />}
          </div>
          <p className="text-[13px] text-gray-500">@abdullahkhan</p>

          {isNewUser && (
            <p className="text-[13px] text-gray-600 flex items-center gap-1.5 pt-1">
              <Mail className="h-3.5 w-3.5 text-gray-400" />{' '}
              abdullah@example.com
            </p>
          )}

          {!isNewUser && (
            <>
              <p className="text-[13px] text-gray-800 leading-snug pt-1">
                <strong className="font-semibold text-gray-900">
                  Software Engineer
                </strong>{' '}
                at{' '}
                <strong className="font-semibold text-gray-900">Stripe</strong>
              </p>
              <p className="text-[12px] text-gray-600 leading-snug">
                Building payment infrastructure at scale · Writing about systems
                & pragmatism
              </p>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-gray-500 pt-1">
                <span>Karachi, Pakistan</span>
                <span>·</span>
                <span className="text-blue-700 font-semibold hover:underline">
                  847 Followers
                </span>
                <span>·</span>
                <span className="text-blue-700 font-semibold hover:underline">
                  312 Following
                </span>
                <span>·</span>
                <span className="text-gray-700 font-semibold">14 Mutuals</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ═══════════ CARDS SECTION ═══════════ */}
      {!isNewUser && (
        <div className="px-3 py-2 space-y-2">
          <div className="bg-white border border-gray-200 rounded-lg p-3 relative">
            {isOwn && (
              <button className="absolute top-3 right-3 text-gray-500">
                <Pencil className="h-4 w-4" />
              </button>
            )}
            <h3 className="text-[15px] font-semibold text-gray-900 mb-1 pr-6">
              Open to job opportunities
            </h3>
            <p className="text-[13px] text-gray-700 leading-snug">
              Software Engineer, Full-Stack Developer, Backend Engineer roles
            </p>
            <button className="text-[13px] font-semibold text-blue-700 mt-2 hover:underline">
              See all details
            </button>
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
              <Eye className="h-4 w-4 text-gray-500" />
              <span className="text-[12px] font-medium text-gray-600">
                Only recruiters
              </span>
            </div>
          </div>

          {/* ✅ Premium Card Added here for Mobile */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 relative text-center">
            <p className="text-[13px] text-gray-700 leading-snug mb-3">
              Use Premium to accelerate your career growth
            </p>
            <PremiumButton />
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-3 relative">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[15px] font-semibold text-gray-900">About</h3>
              {isOwn && (
                <button className="text-gray-500">
                  <Pencil className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="text-[13px] text-gray-800 leading-[1.4]">
              I'm a software engineer focused on payments infrastructure and
              developer tooling. Currently at Stripe, working on APIs that power
              millions of transactions daily. Previously built frontend systems
              at Careem...
              <span className="text-gray-500 cursor-pointer"> ...See more</span>
            </p>
          </div>
        </div>
      )}

      {/* ═══════════ TABS ═══════════ */}
      {!isNewUser && (
        <div className="bg-white mt-2 border-y border-gray-200 sticky top-14 z-10">
          <div className="flex items-center">
            {[
              { id: 'posts', label: 'Posts' },
              { id: 'experience', label: 'Experience' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-3 text-sm font-semibold relative ${activeTab === tab.id ? 'text-gray-900' : 'text-gray-500'}`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-4 right-4 h-[3px] bg-blue-600 rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ═══════════ CONTENT ═══════════ */}
      <div className="px-3 py-3 space-y-2">
        {activeTab === 'posts' ? (
          <div className="space-y-2">
            {posts.map((post, i) => (
              <article
                key={i}
                className="bg-white rounded-lg border border-gray-200 p-3"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80" />
                      <AvatarFallback className="bg-blue-600 text-white text-xs">
                        AK
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-[13px] font-semibold text-gray-900">
                        Abdullah Khan
                      </p>
                      <p className="text-[11px] text-gray-500">
                        @abdullahkhan · {post.time}
                      </p>
                    </div>
                  </div>
                  <button className="text-gray-400">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-[13px] text-gray-800 leading-relaxed">
                  {post.text}
                </p>
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100 text-gray-500">
                  <button className="flex items-center gap-1 text-[11px]">
                    <ThumbsUp className="h-4 w-4" /> {post.likes}
                  </button>
                  <button className="flex items-center gap-1 text-[11px]">
                    <MessageSquare className="h-4 w-4" /> {post.comments}
                  </button>
                  <button className="flex items-center gap-1 text-[11px]">
                    <Repeat2 className="h-4 w-4" /> {post.reposts}
                  </button>
                  <button className="flex items-center gap-1 text-[11px]">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {/* Experience */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[15px] font-semibold text-gray-900">
                  Experience
                </h2>
                {isOwn && (
                  <button className="text-gray-500">
                    <Pencil className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="relative border-l-2 border-gray-100 ml-3 space-y-5">
                {experiences.map((exp, i) => (
                  <div key={i} className="relative pl-6">
                    <span
                      className={`absolute -left-[9px] top-2 h-4 w-4 rounded-full border-4 border-white ${exp.current ? 'bg-blue-600' : 'bg-gray-300'}`}
                    />
                    <div className="flex items-start gap-2.5">
                      <div
                        className={`h-9 w-9 shrink-0 rounded-lg ${exp.bg} flex items-center justify-center text-white font-bold text-sm`}
                      >
                        {exp.logo}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[13px] font-bold text-gray-900">
                          {exp.title}
                        </h3>
                        <p className="text-[12px] text-gray-700">
                          {exp.company} ·{' '}
                          <span className="text-gray-500">{exp.type}</span>
                        </p>
                        <p className="text-[11px] text-gray-500 mt-0.5">
                          {exp.dates}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          {exp.location}
                        </p>
                        <p className="text-[12px] text-gray-700 mt-1.5 leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[15px] font-semibold text-gray-900">
                  Education
                </h2>
                {isOwn && (
                  <button className="text-gray-500">
                    <Pencil className="h-4 w-4" />
                  </button>
                )}
              </div>
              {education.map((edu, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div
                    className={`h-9 w-9 shrink-0 rounded-lg ${edu.bg} flex items-center justify-center text-white font-bold text-sm`}
                  >
                    {edu.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[13px] font-bold text-gray-900">
                      {edu.school}
                    </h3>
                    <p className="text-[12px] text-gray-700">{edu.degree}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {edu.dates}
                    </p>
                    <p className="text-[12px] text-gray-700 mt-1.5 leading-relaxed">
                      {edu.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[15px] font-semibold text-gray-900">
                  Licenses & Certifications
                </h2>
                {isOwn && (
                  <button className="text-gray-500">
                    <Pencil className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div
                      className={`h-9 w-9 shrink-0 rounded-lg ${cert.bg} flex items-center justify-center text-white font-bold text-sm`}
                    >
                      {cert.logo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[13px] font-bold text-gray-900">
                        {cert.name}
                      </h3>
                      <p className="text-[12px] text-gray-700">{cert.issuer}</p>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        {cert.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
