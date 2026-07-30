// app/profile/page.tsx
"use client";

import React, { useState } from "react";
import {
  Code2,
  Trophy,
  Flame,
  Star,
  MapPin,
  Link as LinkIcon,
//   Github,
//   Twitter,
  Calendar,
  TrendingUp,
  Award,
  Target,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
  Settings,
  Share2,
  Zap,
  Moon,
} from "lucide-react";

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("submissions");

  // Generate dummy heatmap data (52 weeks x 7 days)
  const heatmapData = Array.from({ length: 364 }, () => Math.floor(Math.random() * 5));

  const submissions = [
    { problem: "Two Sum", status: "Accepted", time: "2 hours ago", lang: "Python", runtime: "52ms" },
    { problem: "Add Two Numbers", status: "Accepted", time: "5 hours ago", lang: "Python", runtime: "68ms" },
    { problem: "Longest Substring", status: "Wrong Answer", time: "1 day ago", lang: "JavaScript", runtime: "-" },
    { problem: "Median of Two Arrays", status: "Accepted", time: "2 days ago", lang: "Python", runtime: "89ms" },
    { problem: "3Sum", status: "Time Limit", time: "3 days ago", lang: "C++", runtime: "-" },
  ];

  const badges = [
    { name: "Problem Solver", desc: "Solved 100 problems", icon: <Target className="w-5 h-5" />, color: "bg-blue-500/10 text-blue-400" },
    { name: "Streak Master", desc: "30-day streak", icon: <Flame className="w-5 h-5" />, color: "bg-orange-500/10 text-orange-400" },
    { name: "Speed Demon", desc: "Fastest 100 submissions", icon: <Zap className="w-5 h-5" />, color: "bg-yellow-500/10 text-yellow-400" },
    { name: "Night Owl", desc: "Coded at 3 AM", icon: <Moon className="w-5 h-5" />, color: "bg-purple-500/10 text-purple-400" },
    { name: "Polyglot", desc: "Used 5+ languages", icon: <Code2 className="w-5 h-5" />, color: "bg-emerald-500/10 text-emerald-400" },
    { name: "Contest Winner", desc: "Top 10 in a contest", icon: <Trophy className="w-5 h-5" />, color: "bg-amber-500/10 text-amber-400" },
  ];

  const getStatusIcon = (status) => {
    if (status === "Accepted") return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
    if (status === "Wrong Answer") return <XCircle className="w-4 h-4 text-rose-400" />;
    return <AlertCircle className="w-4 h-4 text-amber-400" />;
  };

  const getHeatmapColor = (level) => {
    if (level === 0) return "bg-slate-800";
    if (level === 1) return "bg-emerald-500/20";
    if (level === 2) return "bg-emerald-500/40";
    if (level === 3) return "bg-emerald-500/60";
    return "bg-emerald-500";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Profile Header */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Left: Avatar & Info */}
          <div className="flex-1">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-slate-950 text-3xl font-bold shrink-0">
                JD
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold">John Doe</h1>
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs rounded-full border border-emerald-500/20">
                    Pro Member
                  </span>
                </div>
                <p className="text-slate-400 mb-4">Full Stack Developer • Competitive Programmer</p>
                
                <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> San Francisco, CA
                  </span>
                  <span className="flex items-center gap-1">
                    <LinkIcon className="w-4 h-4" /> johndoe.dev
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> Joined Jan 2023
                  </span>
                </div>

                <div className="flex gap-3">
                  {/* <button className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white hover:border-slate-700 transition-colors">
                    <Github className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white hover:border-slate-700 transition-colors">
                    <Twitter className="w-4 h-4" />
                  </button> */}
                  <button className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm text-slate-300 hover:text-white hover:border-slate-700 transition-colors flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share Profile
                  </button>
                  <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-semibold rounded-lg transition-colors">
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quick Stats */}
          <div className="lg:w-80 grid grid-cols-2 gap-4">
            {[
              { label: "Problems Solved", value: "487", icon: <CheckCircle2 className="w-5 h-5" />, color: "text-emerald-400" },
              { label: "Current Streak", value: "24", icon: <Flame className="w-5 h-5" />, color: "text-orange-400" },
              { label: "Global Rank", value: "#1,245", icon: <Trophy className="w-5 h-5" />, color: "text-amber-400" },
              { label: "Contest Rating", value: "2,145", icon: <Star className="w-5 h-5" />, color: "text-purple-400" },
            ].map((stat, i) => (
              <div key={i} className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
                <div className={`${stat.color} mb-2`}>{stat.icon}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Heatmap */}
        <div className="mb-12 p-6 bg-slate-900 border border-slate-800 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold mb-1">Submission Activity</h2>
              <p className="text-sm text-slate-500">1,247 submissions in the last year</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Less</span>
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((level) => (
                  <div key={level} className={`w-3 h-3 rounded-sm ${getHeatmapColor(level)}`} />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <div className="flex gap-1 min-w-max">
              {Array.from({ length: 52 }).map((_, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {Array.from({ length: 7 }).map((_, dayIndex) => {
                    const index = weekIndex * 7 + dayIndex;
                    const level = heatmapData[index] || 0;
                    return (
                      <div
                        key={dayIndex}
                        className={`w-3 h-3 rounded-sm ${getHeatmapColor(level)} hover:ring-2 hover:ring-slate-600 transition-all cursor-pointer`}
                        title={`${level} submissions`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skill Progress */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { topic: "Arrays & Hashing", solved: 85, total: 100, color: "bg-emerald-500" },
            { topic: "Dynamic Programming", solved: 42, total: 80, color: "bg-blue-500" },
            { topic: "Graphs", solved: 28, total: 60, color: "bg-purple-500" },
          ].map((skill, i) => (
            <div key={i} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium text-sm">{skill.topic}</span>
                <span className="text-sm text-slate-500">
                  {skill.solved}/{skill.total}
                </span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${skill.color} rounded-full transition-all`}
                  style={{ width: `${(skill.solved / skill.total) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Tabs Content */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-slate-800">
            {[
              { id: "submissions", label: "Recent Submissions", icon: Clock },
              { id: "badges", label: "Badges", icon: Award },
              { id: "contests", label: "Contests", icon: Trophy },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-emerald-500 text-emerald-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === "submissions" && (
              <div className="space-y-3">
                {submissions.map((sub, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      {getStatusIcon(sub.status)}
                      <div>
                        <p className="font-medium text-sm text-slate-200 group-hover:text-emerald-400 transition-colors">
                          {sub.problem}
                        </p>
                        <p className="text-xs text-slate-500">{sub.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <span className="text-slate-500">{sub.lang}</span>
                      <span className="text-slate-500 w-16 text-right">{sub.runtime}</span>
                      <ChevronRight className="w-4 h-4 text-slate-600" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "badges" && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {badges.map((badge, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 bg-slate-950 rounded-xl border border-slate-800"
                  >
                    <div className={`p-3 rounded-xl ${badge.color}`}>
                      {badge.icon}
                    </div>
                    <div>
                      <p className="font-medium text-sm text-white">{badge.name}</p>
                      <p className="text-xs text-slate-500">{badge.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "contests" && (
              <div className="space-y-3">
                {[
                  { name: "Weekly Contest 385", rank: 124, score: 18, problems: "3/4" },
                  { name: "Biweekly Contest 128", rank: 89, score: 22, problems: "4/4" },
                  { name: "Weekly Contest 384", rank: 256, score: 12, problems: "2/4" },
                ].map((contest, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800"
                  >
                    <div>
                      <p className="font-medium text-sm text-white">{contest.name}</p>
                      <p className="text-xs text-slate-500">Rank #{contest.rank}</p>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-right">
                        <p className="text-slate-300">{contest.score} pts</p>
                        <p className="text-xs text-slate-500">{contest.problems}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;