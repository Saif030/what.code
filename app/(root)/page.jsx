import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import {
  Code2,
  Trophy,
  Users,
  Zap,
  Star,
  Terminal,
  BarChart3,
  Globe,
  ArrowRight,
  Play,
  Shield,
  Cpu,
  Target,
} from "lucide-react";

export default function HomePage() {

  const stats = [
    { icon: <Code2 className="w-6 h-6" />, value: "3,000+", label: "Coding Problems" },
    { icon: <Users className="w-6 h-6" />, value: "5M+", label: "Active Users" },
    { icon: <Globe className="w-6 h-6" />, value: "150+", label: "Countries" },
    { icon: <Trophy className="w-6 h-6" />, value: "500+", label: "Weekly Contests" },
  ];

  const features = [
    {
      icon: <Terminal className="w-8 h-8 text-emerald-400" />,
      title: "Smart IDE",
      description:
        "Feature-rich code editor with syntax highlighting, auto-completion, and custom test cases in 20+ languages.",
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-blue-400" />,
      title: "Progress Tracking",
      description:
        "Visualize your growth with detailed analytics, skill trees, and personalized difficulty recommendations.",
    },
    {
      icon: <Zap className="w-8 h-8 text-amber-400" />,
      title: "Instant Feedback",
      description:
        "Get real-time verdicts with detailed runtime analysis, memory usage, and edge-case explanations.",
    },
    {
      icon: <Users className="w-8 h-8 text-purple-400" />,
      title: "Community",
      description:
        "Join discussions, share solutions, and learn from editorial explanations written by top competitive programmers.",
    },
    {
      icon: <Target className="w-8 h-8 text-rose-400" />,
      title: "Interview Prep",
      description:
        "Curated problem lists for FAANG interviews with company-tagged questions and mock assessments.",
    },
    {
      icon: <Shield className="w-8 h-8 text-cyan-400" />,
      title: "Anti-Cheat",
      description:
        "Fair play environment with advanced plagiarism detection and proctored contest environments.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Pick a Problem",
      desc: "Browse by difficulty, topic, or company. Filter through 3,000+ curated questions.",
    },
    {
      step: "02",
      title: "Write Code",
      desc: "Use our blazing-fast IDE with IntelliSense, debugger, and multi-language support.",
    },
    {
      step: "03",
      title: "Submit & Learn",
      desc: "Get instant results. Study editorial solutions and optimize for better complexity.",
    },
  ];

  const testimonials = [
    {
      name: "Alex Chen",
      role: "Software Engineer @ Google",
      content:
        "This platform single-handedly prepared me for my technical interviews. The problem quality is unmatched.",
      stars: 5,
    },
    {
      name: "Sarah Miller",
      role: "ICPC World Finalist",
      content:
        "The contest environment feels exactly like a real competition. The editor is smooth and the community is incredibly helpful.",
      stars: 5,
    },
    {
      name: "James Wilson",
      role: "CS Student",
      content:
        "I went from zero to solving hard problems in 6 months. The structured learning paths are a game changer.",
      stars: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-sm text-slate-400 mb-8">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              New contest starting in 2 hours
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              Master <span className="inline-block text-emerald-400 bg-slate-800 px-4 py-2 rotate-3 rounded-2xl">Coding</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                One <span className="inline-block text-emerald-400 px-4 py-2 bg-slate-700 -rotate-3 rounded-2xl">Problem</span> at a Time
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join millions of developers sharpening their skills. Practice algorithms,
              compete in contests, and land your dream job.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="group px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
                Start Coding Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl border border-slate-800 transition-all flex items-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Code Preview Card */}
          <div className="mt-16 max-w-3xl mx-auto">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl shadow-emerald-500/5">
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-950 border-b border-slate-800">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="ml-4 text-xs text-slate-500 font-mono">solution.py</span>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
                <div className="text-slate-500"># Two Sum - Optimized Solution</div>
                <div>
                  <span className="text-purple-400">class</span>{" "}
                  <span className="text-yellow-400">Solution</span>:
                </div>
                <div className="pl-4">
                  <span className="text-purple-400">def</span>{" "}
                  <span className="text-blue-400">twoSum</span>(
                  <span className="text-orange-400">self</span>, nums: List[
                  <span className="text-yellow-400">int</span>], target:{" "}
                  <span className="text-yellow-400">int</span>) -&gt; List[
                  <span className="text-yellow-400">int</span>]:
                </div>
                <div className="pl-8 text-slate-500"># Hash map approach: O(n) time</div>
                <div className="pl-8">
                  seen = {"{"}
                  {"}"}
                </div>
                <div className="pl-8">
                  <span className="text-purple-400">for</span> i, num{" "}
                  <span className="text-purple-400">in</span>{" "}
                  <span className="text-blue-400">enumerate</span>(nums):
                </div>
                <div className="pl-12">
                  complement = target - num
                </div>
                <div className="pl-12">
                  <span className="text-purple-400">if</span> complement{" "}
                  <span className="text-purple-400">in</span> seen:
                </div>
                <div className="pl-16">
                  <span className="text-purple-400">return</span> [seen[complement], i]
                </div>
                <div className="pl-12">
                  seen[num] = i
                </div>
                <div className="mt-4 flex items-center gap-2 text-emerald-400">
                  <Zap className="w-4 h-4" />
                  <span>Accepted • 52ms • Beats 98.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-slate-800 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex items-center gap-4 justify-center">
                <div className="p-3 bg-slate-900 rounded-xl text-emerald-400 border border-slate-800">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="text-emerald-400">Level Up</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A complete ecosystem designed to take you from beginner to expert
              competitive programmer.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group p-6 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-emerald-500/30 hover:bg-slate-900 transition-all duration-300"
              >
                <div className="mb-4 p-3 bg-slate-950 rounded-xl w-fit border border-slate-800 group-hover:border-emerald-500/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-emerald-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How It <span className="text-emerald-400">Works</span>
            </h2>
            <p className="text-slate-400">
              Start solving in less than 5 minutes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((item, idx) => (
              <div key={idx} className="relative">
                <div className="text-6xl font-bold text-slate-800 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">
                  {item.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-slate-800 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Loved by <span className="text-emerald-400">Developers</span>
            </h2>
            <p className="text-slate-400">
              Join thousands who transformed their coding careers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 bg-slate-900 border border-slate-800 rounded-2xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-slate-950 font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">
                      {t.name}
                    </div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20" />
        
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <Cpu className="w-12 h-12 text-emerald-400 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-5xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
            Create your free account today and get access to 3,000+ problems,
            weekly contests, and a global community of developers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition-all hover:scale-105">
              Create Free Account
            </button>
            <button className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl border border-slate-800 transition-all">
              View Problem Set
            </button>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            No credit card required. Free forever for core features.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-slate-950" />
                </div>
                <span className="text-xl font-bold">
                  Code<span className="text-emerald-400">Master</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
                The world's leading platform for coding practice, technical
                interview preparation, and competitive programming.
              </p>
              <div className="flex gap-4">
                {/* {[Github, Twitter, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="p-2 bg-slate-900 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))} */}
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-3">
                {["Problems", "Contests", "Discuss", "Premium", "Teams"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-3">
                {["Blog", "Editorials", "API", "Careers", "Help Center"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-3">
                {["About", "Privacy", "Terms", "Contact", "Status"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              © 2026 CodeMaster. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-sm text-slate-500 hover:text-slate-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-slate-500 hover:text-slate-300"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-sm text-slate-500 hover:text-slate-300"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}