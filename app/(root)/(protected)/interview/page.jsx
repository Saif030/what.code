// app/interview/page.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Code2,
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  MessageSquare,
  Terminal,
  Send,
  Bot,
  User,
  Clock,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Play,
  RotateCcw,
  Settings,
  Maximize2,
  Lightbulb,
  SkipForward,
  ThumbsUp,
  ThumbsDown,
  Volume2,
  VolumeX,
  CheckCircle2,
  XCircle,
  Minimize2,
  Star,
  TrendingUp,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

const InterviewPage = () => {
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [chatOpen, setChatOpen] = useState(true);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [consoleTab, setConsoleTab] = useState("testcase");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      content:
        "Hello! I'm your AI interviewer today. We'll be working on an algorithmic problem together. Feel free to think out loud as you work through it. Ready to begin?",
      timestamp: "Just now",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [code, setCode] = useState(`def merge_intervals(intervals):
    if not intervals:
        return []
    
    # Sort by start time
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    
    for current in intervals[1:]:
        last = merged[-1]
        if current[0] <= last[1]:
            last[1] = max(last[1], current[1])
        else:
            merged.append(current)
    
    return merged`);
  const [isTyping, setIsTyping] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [testResults, setTestResults] = useState(null);

  const chatEndRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    const userMsg = { role: "user", content: inputValue, timestamp: "Just now" };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const responses = [
        "That's an interesting approach. Have you considered the edge case where intervals is empty?",
        "Good thinking! What would be the time complexity of this solution? Can we optimize further?",
        "I see. Can you walk me through how you would handle overlapping intervals step by step?",
        "Nice progress. Let's think about the sorting step — is it necessary or can we do better?",
        "Great! Now let's discuss space complexity. Are we using extra space optimally?",
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: randomResponse, timestamp: "Just now" },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleRunCode = () => {
    setConsoleOpen(true);
    setConsoleTab("result");
    setTestResults(null);
    setTimeout(() => {
      setTestResults({
        status: "Accepted",
        runtime: "68 ms",
        memory: "17.8 MB",
        passed: 3,
        total: 3,
      });
    }, 1200);
  };

  const handleSubmitCode = () => {
    setConsoleOpen(true);
    setConsoleTab("result");
    setTestResults(null);
    setTimeout(() => {
      setTestResults({
        status: "Accepted",
        runtime: "68 ms",
        memory: "17.8 MB",
        passed: 52,
        total: 52,
      });
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content:
            "Excellent work! Your solution handles all edge cases correctly with O(n log n) time complexity due to sorting. Can you think of a scenario where the input might already be sorted? How would that change our approach?",
          timestamp: "Just now",
        },
      ]);
    }, 1500);
  };

  const handleEndInterview = () => setShowReview(true);

  const getDifficultyColor = (diff) => {
    if (diff === "Easy")
      return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (diff === "Medium")
      return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    return "text-rose-400 bg-rose-500/10 border-rose-500/20";
  };

  const testCases = [
    {
      input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
      output: "[[1,6],[8,10],[15,18]]",
    },
    {
      input: "intervals = [[1,4],[4,5]]",
      output: "[[1,5]]",
    },
    {
      input: "intervals = [[1,4],[0,4]]",
      output: "[[0,4]]",
    },
  ];

  // Review Screen
  if (showReview) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Interview Complete!</h1>
            <p className="text-slate-400">Here's how you performed today</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: "Problems", value: "1/1", icon: <Code2 className="w-5 h-5" /> },
              { label: "Time Used", value: "24:18", icon: <Clock className="w-5 h-5" /> },
              { label: "Score", value: "92/100", icon: <Star className="w-5 h-5" /> },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-center"
              >
                <div className="flex justify-center mb-2 text-emerald-400">
                  {stat.icon}
                </div>
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-4 mb-8">
            <h3 className="font-semibold text-lg">AI Feedback</h3>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
              <div className="flex items-start gap-3">
                <Bot className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                <div className="space-y-2 text-sm text-slate-300">
                  <p>
                    <strong className="text-white">Strengths:</strong> Excellent
                    understanding of sorting-based approaches. Clean, readable code
                    with good variable naming.
                  </p>
                  <p>
                    <strong className="text-white">Areas to Improve:</strong> Consider
                    discussing edge cases (empty input, single interval) before
                    diving into the solution. Practice explaining your thought
                    process more verbosely.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
              Start New Interview
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="flex-1 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl border border-slate-700 transition-colors">
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-slate-950 text-slate-100 flex flex-col overflow-hidden">
      {/* Top Bar */}
      <header className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 shrink-0 z-20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Code2 className="w-4 h-4 text-slate-950" />
            </div>
            <span className="font-bold text-sm hidden sm:inline">
              CodeMaster Interview
            </span>
          </div>
          <div className="h-6 w-px bg-slate-800 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-300">
              Merge Intervals
            </span>
            <span
              className={`px-2 py-0.5 text-xs rounded-full border ${getDifficultyColor(
                "Medium"
              )}`}
            >
              Medium
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${
              timeLeft < 300
                ? "bg-rose-500/10 border-rose-500/30 text-rose-400"
                : "bg-slate-800 border-slate-700 text-slate-300"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span className="font-mono text-sm font-medium">
              {formatTime(timeLeft)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMicOn(!isMicOn)}
              className={`p-2 rounded-lg transition-colors ${
                isMicOn
                  ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  : "bg-rose-500/10 text-rose-400 border border-rose-500/30"
              }`}
            >
              {isMicOn ? (
                <Mic className="w-4 h-4" />
              ) : (
                <MicOff className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={`p-2 rounded-lg transition-colors ${
                isVideoOn
                  ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  : "bg-rose-500/10 text-rose-400 border border-rose-500/30"
              }`}
            >
              {isVideoOn ? (
                <Video className="w-4 h-4" />
              ) : (
                <VideoOff className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={handleEndInterview}
              className="p-2 bg-rose-500/10 text-rose-400 border border-rose-500/30 rounded-lg hover:bg-rose-500/20 transition-colors"
              title="End Interview"
            >
              <PhoneOff className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Problem & Chat */}
        <div
          className={`${
            chatOpen ? "w-[45%]" : "w-0"
          } flex flex-col border-r border-slate-800 transition-all duration-300 min-w-0 relative`}
        >
          {!chatOpen && (
            <button
              onClick={() => setChatOpen(true)}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-slate-800 border border-l-0 border-slate-700 rounded-r-lg text-slate-400 hover:text-white"
            >
              <ChevronDown className="w-4 h-4 -rotate-90" />
            </button>
          )}

          {chatOpen && (
            <>
              {/* Problem Description */}
              <div className="h-[45%] overflow-y-auto border-b border-slate-800 bg-slate-950">
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">56. Merge Intervals</h2>
                    <button
                      onClick={() => setChatOpen(false)}
                      className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-white"
                    >
                      <ChevronDown className="w-4 h-4 rotate-90" />
                    </button>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    Given an array of{" "}
                    <code className="bg-slate-800 px-1 rounded text-emerald-400 text-xs">
                      intervals
                    </code>{" "}
                    where{" "}
                    <code className="bg-slate-800 px-1 rounded text-emerald-400 text-xs">
                      intervals[i] = [starti, endi]
                    </code>
                    , merge all overlapping intervals, and return{" "}
                    <em>
                      an array of the non-overlapping intervals that cover all the
                      intervals in the input
                    </em>
                    .
                  </p>

                  <div className="space-y-3">
                    {testCases.slice(0, 2).map((ex, i) => (
                      <div
                        key={i}
                        className="bg-slate-900 rounded-lg p-3 border border-slate-800"
                      >
                        <p className="text-xs text-slate-500 mb-1">
                          Example {i + 1}:
                        </p>
                        <div className="font-mono text-sm space-y-1">
                          <p className="text-slate-400">
                            Input:{" "}
                            <span className="text-slate-200">{ex.input}</span>
                          </p>
                          <p className="text-slate-400">
                            Output:{" "}
                            <span className="text-emerald-400">{ex.output}</span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors">
                      <Lightbulb className="w-3.5 h-3.5" />
                      Hint
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors">
                      <SkipForward className="w-3.5 h-3.5" />
                      Skip
                    </button>
                  </div>
                </div>
              </div>

              {/* AI Chat */}
              <div className="flex-1 flex flex-col min-h-0 bg-slate-900/30">
                <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between bg-slate-900">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">AI Interviewer</span>
                  </div>
                  <button className="p-1.5 hover:bg-slate-800 rounded text-slate-400">
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex gap-3 ${
                        msg.role === "user" ? "flex-row-reverse" : ""
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          msg.role === "ai"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : "bg-slate-700 text-slate-300"
                        }`}
                      >
                        {msg.role === "ai" ? (
                          <Bot className="w-4 h-4" />
                        ) : (
                          <User className="w-4 h-4" />
                        )}
                      </div>
                      <div
                        className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                          msg.role === "ai"
                            ? "bg-slate-800 text-slate-200 rounded-tl-none"
                            : "bg-emerald-500/10 text-emerald-100 border border-emerald-500/20 rounded-tr-none"
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none">
                        <div className="flex gap-1">
                          <div
                            className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"
                            style={{ animationDelay: "0ms" }}
                          />
                          <div
                            className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"
                            style={{ animationDelay: "150ms" }}
                          />
                          <div
                            className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"
                            style={{ animationDelay: "300ms" }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Chat Input */}
                <div className="p-4 border-t border-slate-800 bg-slate-900">
                  <div className="flex gap-2">
                    <textarea
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Type your message..."
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 resize-none h-10 max-h-32"
                      rows={1}
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!inputValue.trim()}
                      className="p-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 rounded-xl transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 text-center">
                    Press Enter to send, Shift+Enter for new line
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Panel - Code Editor */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Editor Toolbar */}
          <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-slate-500" />
                <span className="text-xs text-slate-500 font-mono">
                  solution.py
                </span>
              </div>
              <div className="h-4 w-px bg-slate-800" />
              <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors">
                <span>Python3</span>
                <ChevronDown className="w-3 h-3" />
              </button>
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
          <div className="flex-1 relative flex">
            <div className="w-12 bg-slate-950 border-r border-slate-800/50 py-4 text-right pr-2 text-xs text-slate-600 font-mono select-none leading-relaxed">
              {code.split("\n").map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 bg-slate-950 text-slate-300 font-mono text-sm p-4 resize-none focus:outline-none leading-relaxed"
              spellCheck={false}
            />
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
                  {consoleOpen ? (
                    <Minimize2 className="w-3 h-3" />
                  ) : (
                    <Maximize2 className="w-3 h-3" />
                  )}
                  Console
                </button>
                {consoleOpen && (
                  <>
                    <button
                      onClick={() => setConsoleTab("testcase")}
                      className={`text-sm ${
                        consoleTab === "testcase"
                          ? "text-emerald-400"
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Test Case
                    </button>
                    <button
                      onClick={() => setConsoleTab("result")}
                      className={`text-sm ${
                        consoleTab === "result"
                          ? "text-emerald-400"
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Result
                    </button>
                  </>
                )}
              </div>
              {consoleOpen && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setTestResults(null);
                      setConsoleTab("testcase");
                    }}
                    className="text-xs text-slate-500 hover:text-white flex items-center gap-1"
                  >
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
                        + Custom
                      </button>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-slate-500 mb-1 block">
                          intervals =
                        </label>
                        <input
                          type="text"
                          defaultValue="[[1,3],[2,6],[8,10],[15,18]]"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 font-mono focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {!testResults ? (
                      <div className="flex items-center justify-center h-full text-slate-500 text-sm">
                        Run your code to see results...
                      </div>
                    ) : (
                      <>
                        <div
                          className={`flex items-center gap-2 mb-4 ${
                            testResults.status === "Accepted"
                              ? "text-emerald-400"
                              : "text-rose-400"
                          }`}
                        >
                          {testResults.status === "Accepted" ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : (
                            <XCircle className="w-5 h-5" />
                          )}
                          <span className="font-medium">{testResults.status}</span>
                          <span className="text-xs text-slate-500">
                            Runtime: {testResults.runtime} • Memory:{" "}
                            {testResults.memory}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-3 mb-4">
                          {testCases.map((tc, i) => (
                            <div
                              key={i}
                              className="p-3 bg-slate-950 rounded-lg border border-emerald-500/20"
                            >
                              <p className="text-xs text-slate-500 mb-1">
                                Case {i + 1}
                              </p>
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 mb-1" />
                              <p className="text-xs font-mono text-emerald-400">
                                {tc.output}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="bg-slate-950 rounded-lg p-3 border border-slate-800">
                          <p className="text-xs text-slate-500">
                            {testResults.passed}/{testResults.total} test cases
                            passed
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Action Bar */}
          <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={handleRunCode}
                className="flex items-center gap-2 px-4 py-2 text-sm bg-slate-800 hover:bg-slate-700 text-emerald-400 rounded-lg border border-slate-700 transition-colors"
              >
                <Play className="w-4 h-4" />
                Run
              </button>
              <button
                onClick={handleSubmitCode}
                className="flex items-center gap-2 px-4 py-2 text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-lg transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                Submit
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleEndInterview}
                className="px-4 py-2 text-sm text-rose-400 hover:bg-rose-500/10 rounded-lg border border-rose-500/20 transition-colors"
              >
                End Interview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPage;