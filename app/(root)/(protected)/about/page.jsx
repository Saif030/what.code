// app/about/page.tsx
"use client";

import React from "react";
import {
  Code2,
  Target,
  Heart,
  Globe,
  Zap,
  Users,
  ArrowRight,
  Quote,
} from "lucide-react";

const AboutPage = () => {
  const values = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Mission First",
      desc: "We believe quality technical education should be accessible to everyone, everywhere.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Move Fast",
      desc: "We ship features weekly and iterate based on community feedback. Speed is our advantage.",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "User Obsessed",
      desc: "Every decision starts with the user. We build what developers actually need, not what sounds good in meetings.",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Community",
      desc: "Coding has no borders. We foster an inclusive environment for learners from 150+ countries.",
    },
  ];

  const team = [
    { name: "Alex Rivera", role: "CEO & Co-Founder", initials: "AR" },
    { name: "Sarah Chen", role: "CTO & Co-Founder", initials: "SC" },
    { name: "James Wilson", role: "Head of Engineering", initials: "JW" },
    { name: "Priya Patel", role: "Lead Product Designer", initials: "PP" },
    { name: "Marcus Johnson", role: "Head of Content", initials: "MJ" },
    { name: "Emma Davis", role: "Community Lead", initials: "ED" },
  ];

  const milestones = [
    { year: "2020", event: "CodeMaster founded in a dorm room" },
    { year: "2021", event: "Reached 100,000 registered users" },
    { year: "2022", event: "Launched AI Interview Practice feature" },
    { year: "2023", event: "5 million active users milestone" },
    { year: "2024", event: "Expanded to 20+ programming languages" },
    { year: "2026", event: "Global leader in technical interview prep" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 tracking-tight">
            We're Building the Future of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Technical Education
            </span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            CodeMaster started with a simple idea: make coding interview preparation
            accessible, engaging, and effective for everyone. Today, we're the
            platform of choice for millions of developers worldwide.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "5M+", label: "Active Users" },
              { value: "150+", label: "Countries" },
              { value: "50+", label: "Team Members" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Why We Exist
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                Every developer deserves a fair shot at their dream job. We built
                CodeMaster to democratize access to high-quality coding practice and
                interview preparation. No expensive bootcamps. No gatekeeping. Just
                pure, focused learning.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Our platform combines algorithmic problem solving with real-world
                interview scenarios, powered by AI feedback that helps you improve
                faster than traditional methods.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-3xl" />
              <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8">
                <Quote className="w-10 h-10 text-emerald-500/20 mb-4" />
                <p className="text-xl text-slate-300 leading-relaxed mb-6">
                  "The best way to predict the future is to code it. We're here to
                  help every developer write their own success story."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-slate-950 font-bold">
                    AR
                  </div>
                  <div>
                    <p className="font-semibold text-white">Alex Rivera</p>
                    <p className="text-sm text-slate-500">CEO & Co-Founder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-slate-400">The principles that guide everything we do</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-emerald-500/30 transition-colors group"
              >
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-emerald-400 mb-4 group-hover:bg-emerald-500/10 transition-colors">
                  {v.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-slate-900/30 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
            <p className="text-slate-400">From a side project to a global platform</p>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
            {milestones.map((m, i) => (
              <div
                key={i}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-900 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-emerald-400 font-bold">{m.year}</span>
                  </div>
                  <p className="text-slate-300">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Meet the Team</h2>
            <p className="text-slate-400">Passionate builders behind the platform</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div
                key={i}
                className="group p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-emerald-500/30 transition-all text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-slate-950 text-xl font-bold">
                  {member.initials}
                </div>
                <h3 className="font-semibold text-lg text-white mb-1">{member.name}</h3>
                <p className="text-sm text-slate-500 mb-4">{member.role}</p>
                {/* <div className="flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-emerald-400">
                    <Twitter className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-emerald-400">
                    <Linkedin className="w-4 h-4" />
                  </button>
                </div> */}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-3xl p-12 border border-slate-800">
          <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            We're always looking for talented individuals who are passionate about
            education and technology.
          </p>
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition-colors">
            View Open Positions
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center">
              <Code2 className="w-4 h-4 text-slate-950" />
            </div>
            <span className="font-semibold">
              Code<span className="text-emerald-400">Master</span>
            </span>
          </div>
          <p className="text-sm text-slate-500">© 2026 CodeMaster. All rights reserved.</p>
          {/* <div className="flex gap-4">
            <Github className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer" />
            <Twitter className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer" />
            <Linkedin className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer" />
          </div> */}
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;