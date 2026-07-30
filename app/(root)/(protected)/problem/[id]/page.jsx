// app/problem/[id]/page.tsx
"use client";

import React, { useState } from "react";
import {
  Play,
  Check,
  ChevronLeft,
  Clock,
  ThumbsUp,
  ThumbsDown,
  BookOpen,
  MessageSquare,
  History,
  Settings,
  RotateCcw,
  ChevronDown,
  Bug,
  Lightbulb,
  Tag,
  Award,
  Maximize2,
  Minimize2,
} from "lucide-react";

const ProblemPage = () => {
  const [activeTab, setActiveTab] = useState("description");
  const [language, setLanguage] = useState("python");
  const [consoleOpen, setConsoleOpen] = useState(true);
  const [consoleTab, setConsoleTab] = useState("testcase");
  const [code, setCode] = useState(`class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in seen:
                return [seen[complement], i]
            seen[num] = i
        return []`);

  const testCases = [
    { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
    { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
    { input: "nums = [3,3], target = 6", output: "[0,1]" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Navigation */}
      <nav className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center">
              <span className="text-slate-950 font-bold text-xs">C</span>
            </div>
            <span className="font-semibold text-sm">1. Two Sum</span>
          </div>
          <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs rounded-full border border-emerald-500/20">
            Easy
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white">
            <Settings className="w-4 h-4" />
          </button>
          <div className="h-6 w-px bg-slate-800" />
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors">
            <span>Python</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          <button className="flex items-center gap-2 px-4 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors">
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 text-emerald-400 rounded-lg border border-slate-700 transition-colors">
            <Play className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Run</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-1.5 text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-lg transition-colors">
            <Check className="w-3.5 h-3.5" />
            <span>Submit</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Problem Description */}
        <div className="w-full lg:w-[45%] border-r border-slate-800 flex flex-col min-w-0">
          {/* Tabs */}
          <div className="flex border-b border-slate-800 bg-slate-900/50">
            {[
              { id: "description", label: "Description", icon: BookOpen },
              { id: "submissions", label: "Submissions", icon: History },
              { id: "discussion", label: "Discussion", icon: MessageSquare },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-emerald-500 text-emerald-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {activeTab === "description" && (
              <>
                <div>
                  <h1 className="text-2xl font-bold mb-2">1. Two Sum</h1>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded border border-emerald-500/20">
                      Easy
                    </span>
                    <span className="px-2 py-1 bg-slate-800 text-slate-400 text-xs rounded border border-slate-700 flex items-center gap-1">
                      <ThumbsUp className="w-3 h-3" /> 45.2K
                    </span>
                    <span className="px-2 py-1 bg-slate-800 text-slate-400 text-xs rounded border border-slate-700 flex items-center gap-1">
                      <ThumbsDown className="w-3 h-3" /> 1.2K
                    </span>
                  </div>
                </div>

                <div className="prose prose-invert prose-sm max-w-none">
                  <p className="text-slate-300 leading-relaxed">
                    Given an array of integers <code className="bg-slate-800 px-1.5 py-0.5 rounded text-emerald-400 text-xs">nums</code> and an integer <code className="bg-slate-800 px-1.5 py-0.5 rounded text-emerald-400 text-xs">target</code>, return indices of the two numbers such that they add up to <code className="bg-slate-800 px-1.5 py-0.5 rounded text-emerald-400 text-xs">target</code>.
                  </p>
                  <p className="text-slate-300 leading-relaxed mt-4">
                    You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.
                  </p>
                  <p className="text-slate-300 leading-relaxed mt-4">
                    You can return the answer in any order.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-900 rounded-xl border border-slate-800 p-4">
                    <p className="text-sm font-semibold text-slate-200 mb-2">Example 1:</p>
                    <div className="bg-slate-950 rounded-lg p-3 font-mono text-sm space-y-1 border border-slate-800">
                      <p className="text-slate-400">
                        Input: <span className="text-slate-200">nums = [2,7,11,15], target = 9</span>
                      </p>
                      <p className="text-slate-400">
                        Output: <span className="text-emerald-400">[0,1]</span>
                      </p>
                      <p className="text-slate-500 text-xs mt-2">
                        Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-xl border border-slate-800 p-4">
                    <p className="text-sm font-semibold text-slate-200 mb-2">Example 2:</p>
                    <div className="bg-slate-950 rounded-lg p-3 font-mono text-sm space-y-1 border border-slate-800">
                      <p className="text-slate-400">
                        Input: <span className="text-slate-200">nums = [3,2,4], target = 6</span>
                      </p>
                      <p className="text-slate-400">
                        Output: <span className="text-emerald-400">[1,2]</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate-200">Constraints:</p>
                  <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
                    <li><code className="bg-slate-800 px-1 rounded text-xs">2 ≤ nums.length ≤ 10⁴</code></li>
                    <li><code className="bg-slate-800 px-1 rounded text-xs">-10⁹ ≤ nums[i] ≤ 10⁹</code></li>
                    <li><code className="bg-slate-800 px-1 rounded text-xs">-10⁹ ≤ target ≤ 10⁹</code></li>
                    <li>Only one valid answer exists.</li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-4">
                  {["Array", "Hash Table", "Two Pointers"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-800 text-slate-400 text-xs rounded-full border border-slate-700 hover:border-emerald-500/30 hover:text-emerald-400 cursor-pointer transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4 border-t border-slate-800">
                  <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors">
                    <Lightbulb className="w-4 h-4" />
                    Hints
                  </button>
                  <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-rose-400 transition-colors">
                    <Bug className="w-4 h-4" />
                    Report Issue
                  </button>
                </div>
              </>
            )}

            {activeTab === "submissions" && (
              <div className="space-y-3">
                {[
                  { status: "Accepted", time: "2 mins ago", runtime: "52ms", memory: "18MB", lang: "Python3" },
                  { status: "Wrong Answer", time: "10 mins ago", runtime: "-", memory: "-", lang: "Python3" },
                  { status: "Time Limit Exceeded", time: "25 mins ago", runtime: "-", memory: "-", lang: "Python3" },
                ].map((sub, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-slate-900 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          sub.status === "Accepted"
                            ? "bg-emerald-500"
                            : sub.status === "Wrong Answer"
                            ? "bg-rose-500"
                            : "bg-amber-500"
                        }`}
                      />
                      <div>
                        <p
                          className={`text-sm font-medium ${
                            sub.status === "Accepted"
                              ? "text-emerald-400"
                              : sub.status === "Wrong Answer"
                              ? "text-rose-400"
                              : "text-amber-400"
                          }`}
                        >
                          {sub.status}
                        </p>
                        <p className="text-xs text-slate-500">{sub.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-300">{sub.lang}</p>
                      <p className="text-xs text-slate-500">
                        {sub.runtime} • {sub.memory}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "discussion" && (
              <div className="space-y-4">
                {[
                  { user: "algo_expert", title: "O(n) Hash Map Explanation", replies: 42, upvotes: 156 },
                  { user: "cs_student_99", title: "Why two pointers doesn't work here?", replies: 12, upvotes: 34 },
                  { user: "senior_dev", title: "Java solution with detailed comments", replies: 8, upvotes: 89 },
                ].map((post, i) => (
                  <div
                    key={i}
                    className="p-4 bg-slate-900 rounded-xl border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors"
                  >
                    <h3 className="font-medium text-slate-200 mb-2">{post.title}</h3>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span>@{post.user}</span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" /> {post.replies}
                      </span>
                      <span className="flex items-center gap-1">
                        <ThumbsUp className="w-3 h-3" /> {post.upvotes}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="hidden lg:flex flex-1 flex-col min-w-0 bg-slate-950">
          {/* Editor Toolbar */}
          <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-mono">solution.py</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white">
                <Settings className="w-4 h-4" />
              </button>
              <button className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white">
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Code Area */}
          <div className="flex-1 relative">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-full bg-slate-950 text-slate-300 font-mono text-sm p-4 resize-none focus:outline-none leading-relaxed"
              spellCheck={false}
            />
            {/* Line Numbers */}
            <div className="absolute left-0 top-0 bottom-0 w-10 bg-slate-950 border-r border-slate-800/50 text-right pr-2 pt-4 text-xs text-slate-600 font-mono select-none">
              {code.split("\n").map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
          </div>

          {/* Console / Test Cases */}
          <div
            className={`border-t border-slate-800 bg-slate-900 transition-all duration-300 ${
              consoleOpen ? "h-64" : "h-10"
            }`}
          >
            <div className="flex items-center justify-between px-4 h-10 border-b border-slate-800 bg-slate-900">
              <div className="flex items-center gap-6">
                <button
                  onClick={() => setConsoleOpen(!consoleOpen)}
                  className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white"
                >
                  Console
                  {consoleOpen ? (
                    <Minimize2 className="w-3 h-3" />
                  ) : (
                    <Maximize2 className="w-3 h-3" />
                  )}
                </button>
                {consoleOpen && (
                  <>
                    <button
                      onClick={() => setConsoleTab("testcase")}
                      className={`text-sm ${
                        consoleTab === "testcase" ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Test Case
                    </button>
                    <button
                      onClick={() => setConsoleTab("result")}
                      className={`text-sm ${
                        consoleTab === "result" ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Result
                    </button>
                  </>
                )}
              </div>
              {consoleOpen && (
                <div className="flex items-center gap-2">
                  <button className="text-xs text-slate-500 hover:text-white flex items-center gap-1">
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                </div>
              )}
            </div>

            {consoleOpen && (
              <div className="p-4 h-[calc(100%-2.5rem)] overflow-y-auto">
                {consoleTab === "testcase" ? (
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      {testCases.map((_, i) => (
                        <button
                          key={i}
                          className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                            i === 0
                              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                              : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
                          }`}
                        >
                          Case {i + 1}
                        </button>
                      ))}
                      <button className="px-3 py-1.5 text-xs rounded-lg border border-dashed border-slate-700 text-slate-500 hover:border-slate-600">
                        + Add
                      </button>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">nums =</label>
                        <input
                          type="text"
                          defaultValue="[2,7,11,15]"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 font-mono focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">target =</label>
                        <input
                          type="text"
                          defaultValue="9"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 font-mono focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-emerald-400 mb-4">
                      <Check className="w-4 h-4" />
                      <span className="text-sm font-medium">Accepted</span>
                      <span className="text-xs text-slate-500">Runtime: 52ms • Memory: 18.1MB</span>
                    </div>
                    <div className="bg-slate-950 rounded-lg p-3 border border-slate-800">
                      <p className="text-xs text-slate-500 mb-1">Output:</p>
                      <p className="text-sm font-mono text-emerald-400">[0, 1]</p>
                    </div>
                    <div className="bg-slate-950 rounded-lg p-3 border border-slate-800">
                      <p className="text-xs text-slate-500 mb-1">Expected:</p>
                      <p className="text-sm font-mono text-slate-300">[0, 1]</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemPage;