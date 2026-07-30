// app/problems/page.jsx
"use client";

import React, { useState, useMemo } from "react";
import {
  Code2,
  Search,
  CheckCircle2,
  XCircle,
  Circle,
  Filter,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Flame,
  TrendingUp,
  ArrowUpDown,
  Tag,
  Clock,
  BarChart3,
  Star,
} from "lucide-react";

export default function ProblemsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [tagFilter, setTagFilter] = useState("All");
  const [sortConfig, setSortConfig] = useState({ key: "id", direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const itemsPerPage = 15;

  // Mock data
  const problems = [
    { id: 1, title: "Two Sum", difficulty: "Easy", acceptance: "48.5%", status: "Solved", tags: ["Array", "Hash Table"], attempts: 1240 },
    { id: 2, title: "Add Two Numbers", difficulty: "Medium", acceptance: "40.2%", status: "Solved", tags: ["Linked List", "Math"], attempts: 890 },
    { id: 3, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", acceptance: "33.8%", status: "Attempted", tags: ["String", "Sliding Window"], attempts: 2100 },
    { id: 4, title: "Median of Two Sorted Arrays", difficulty: "Hard", acceptance: "38.9%", status: "Todo", tags: ["Array", "Binary Search"], attempts: 3400 },
    { id: 5, title: "Longest Palindromic Substring", difficulty: "Medium", acceptance: "32.7%", status: "Todo", tags: ["String", "DP"], attempts: 1500 },
    { id: 6, title: "Zigzag Conversion", difficulty: "Medium", acceptance: "45.1%", status: "Todo", tags: ["String"], attempts: 670 },
    { id: 7, title: "Reverse Integer", difficulty: "Medium", acceptance: "27.9%", status: "Solved", tags: ["Math"], attempts: 1800 },
    { id: 8, title: "String to Integer (atoi)", difficulty: "Medium", acceptance: "16.8%", status: "Attempted", tags: ["String"], attempts: 2200 },
    { id: 9, title: "Palindrome Number", difficulty: "Easy", acceptance: "55.2%", status: "Solved", tags: ["Math"], attempts: 950 },
    { id: 10, title: "Regular Expression Matching", difficulty: "Hard", acceptance: "28.3%", status: "Todo", tags: ["String", "DP", "Recursion"], attempts: 4100 },
    { id: 11, title: "Container With Most Water", difficulty: "Medium", acceptance: "54.3%", status: "Solved", tags: ["Array", "Two Pointers"], attempts: 1300 },
    { id: 12, title: "Integer to Roman", difficulty: "Medium", acceptance: "63.2%", status: "Todo", tags: ["Math", "String"], attempts: 540 },
    { id: 13, title: "Roman to Integer", difficulty: "Easy", acceptance: "58.1%", status: "Solved", tags: ["Math", "String"], attempts: 780 },
    { id: 14, title: "Longest Common Prefix", difficulty: "Easy", acceptance: "40.9%", status: "Todo", tags: ["String"], attempts: 920 },
    { id: 15, title: "3Sum", difficulty: "Medium", acceptance: "32.5%", status: "Attempted", tags: ["Array", "Two Pointers"], attempts: 2800 },
    { id: 16, title: "3Sum Closest", difficulty: "Medium", acceptance: "46.2%", status: "Todo", tags: ["Array", "Two Pointers"], attempts: 620 },
    { id: 17, title: "Letter Combinations of a Phone Number", difficulty: "Medium", acceptance: "55.8%", status: "Todo", tags: ["String", "Backtracking"], attempts: 1100 },
    { id: 18, title: "4Sum", difficulty: "Medium", acceptance: "36.1%", status: "Todo", tags: ["Array", "Two Pointers"], attempts: 890 },
    { id: 19, title: "Remove Nth Node From End of List", difficulty: "Medium", acceptance: "44.3%", status: "Solved", tags: ["Linked List", "Two Pointers"], attempts: 1340 },
    { id: 20, title: "Valid Parentheses", difficulty: "Easy", acceptance: "51.5%", status: "Solved", tags: ["String", "Stack"], attempts: 1560 },
    { id: 21, title: "Merge Two Sorted Lists", difficulty: "Easy", acceptance: "61.9%", status: "Solved", tags: ["Linked List", "Recursion"], attempts: 980 },
    { id: 22, title: "Generate Parentheses", difficulty: "Medium", acceptance: "71.9%", status: "Todo", tags: ["String", "Backtracking"], attempts: 1200 },
    { id: 23, title: "Merge k Sorted Lists", difficulty: "Hard", acceptance: "49.8%", status: "Todo", tags: ["Linked List", "Heap"], attempts: 2100 },
    { id: 24, title: "Swap Nodes in Pairs", difficulty: "Medium", acceptance: "62.5%", status: "Todo", tags: ["Linked List", "Recursion"], attempts: 670 },
    { id: 25, title: "Reverse Nodes in a k-Group", difficulty: "Hard", acceptance: "55.1%", status: "Todo", tags: ["Linked List", "Recursion"], attempts: 1800 },
  ];

  const allTags = [...new Set(problems.flatMap((p) => p.tags))].sort();

  const getDifficultyStyle = (difficulty) => {
    if (difficulty === "Easy")
      return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (difficulty === "Medium")
      return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    return "text-rose-400 bg-rose-500/10 border-rose-500/20";
  };

  const getStatusIcon = (status) => {
    if (status === "Solved")
      return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
    if (status === "Attempted")
      return <Clock className="w-5 h-5 text-amber-400" />;
    return <Circle className="w-5 h-5 text-slate-600" />;
  };

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const filteredProblems = useMemo(() => {
    let result = [...problems];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.id.toString().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (difficultyFilter !== "All") {
      result = result.filter((p) => p.difficulty === difficultyFilter);
    }

    if (statusFilter !== "All") {
      result = result.filter((p) => p.status === statusFilter);
    }

    if (tagFilter !== "All") {
      result = result.filter((p) => p.tags.includes(tagFilter));
    }

    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (sortConfig.key === "acceptance") {
        aVal = parseFloat(aVal);
        bVal = parseFloat(bVal);
      }

      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [searchQuery, difficultyFilter, statusFilter, tagFilter, sortConfig]);

  const totalPages = Math.ceil(filteredProblems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProblems = filteredProblems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const solvedCount = problems.filter((p) => p.status === "Solved").length;
  const attemptedCount = problems.filter((p) => p.status === "Attempted").length;
  const easySolved = problems.filter(
    (p) => p.status === "Solved" && p.difficulty === "Easy"
  ).length;
  const mediumSolved = problems.filter(
    (p) => p.status === "Solved" && p.difficulty === "Medium"
  ).length;
  const hardSolved = problems.filter(
    (p) => p.status === "Solved" && p.difficulty === "Hard"
  ).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{solvedCount}</p>
              <p className="text-xs text-slate-500">Solved</p>
            </div>
          </div>
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-400">{easySolved}</p>
              <p className="text-xs text-slate-500">Easy</p>
            </div>
          </div>
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-400">{mediumSolved}</p>
              <p className="text-xs text-slate-500">Medium</p>
            </div>
          </div>
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex items-center gap-4">
            <div className="p-3 bg-rose-500/10 rounded-xl text-rose-400">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-rose-400">{hardSolved}</p>
              <p className="text-xs text-slate-500">Hard</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 p-6 bg-slate-900 border border-slate-800 rounded-2xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-slate-400" />
              <span className="font-semibold text-sm">Your Progress</span>
            </div>
            <span className="text-sm text-slate-500">
              {solvedCount} / {problems.length} problems solved
            </span>
          </div>
          <div className="h-3 bg-slate-800 rounded-full overflow-hidden flex">
            <div
              className="h-full bg-emerald-500"
              style={{
                width: `${(easySolved / problems.length) * 100}%`,
              }}
            />
            <div
              className="h-full bg-amber-500"
              style={{
                width: `${(mediumSolved / problems.length) * 100}%`,
              }}
            />
            <div
              className="h-full bg-rose-500"
              style={{
                width: `${(hardSolved / problems.length) * 100}%`,
              }}
            />
          </div>
          <div className="flex gap-4 mt-3 text-xs">
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Easy
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Medium
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              Hard
            </span>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search by title, number, or tag..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                showFilters
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
              <ChevronDown
                className={`w-3 h-3 transition-transform ${
                  showFilters ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {showFilters && (
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-4 animate-in slide-in-from-top-2">
              {/* Difficulty */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-wider">
                  Difficulty
                </p>
                <div className="flex flex-wrap gap-2">
                  {["All", "Easy", "Medium", "Hard"].map((d) => (
                    <button
                      key={d}
                      onClick={() => {
                        setDifficultyFilter(d);
                        setCurrentPage(1);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                        difficultyFilter === d
                          ? d === "Easy"
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                            : d === "Medium"
                            ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                            : d === "Hard"
                            ? "bg-rose-500/10 border-rose-500/30 text-rose-400"
                            : "bg-slate-800 border-slate-600 text-white"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-wider">
                  Status
                </p>
                <div className="flex flex-wrap gap-2">
                  {["All", "Solved", "Attempted", "Todo"].map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setStatusFilter(s);
                        setCurrentPage(1);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                        statusFilter === s
                          ? "bg-slate-800 border-slate-600 text-white"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-wider">
                  Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setTagFilter("All");
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      tagFilter === "All"
                        ? "bg-slate-800 border-slate-600 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    All
                  </button>
                  {allTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        setTagFilter(tag);
                        setCurrentPage(1);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                        tagFilter === tag
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-slate-500">
            Showing <span className="text-slate-300 font-medium">{filteredProblems.length}</span> problems
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Sort by:</span>
            <select
              value={`${sortConfig.key}-${sortConfig.direction}`}
              onChange={(e) => {
                const [key, direction] = e.target.value.split("-");
                setSortConfig({ key, direction });
              }}
              className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/50"
            >
              <option value="id-asc">Problem # (Asc)</option>
              <option value="id-desc">Problem # (Desc)</option>
              <option value="acceptance-desc">Acceptance (High)</option>
              <option value="acceptance-asc">Acceptance (Low)</option>
            </select>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden mb-6">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/80">
                <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider w-16">
                  Status
                </th>
                <th
                  className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300"
                  onClick={() => handleSort("id")}
                >
                  <div className="flex items-center gap-1">
                    #
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Title
                </th>
                <th
                  className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300"
                  onClick={() => handleSort("difficulty")}
                >
                  <div className="flex items-center gap-1">
                    Difficulty
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th
                  className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300"
                  onClick={() => handleSort("acceptance")}
                >
                  <div className="flex items-center gap-1">
                    Acceptance
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Tags
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {paginatedProblems.map((problem) => (
                <tr
                  key={problem.id}
                  className="group hover:bg-slate-800/50 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4">
                    {getStatusIcon(problem.status)}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-mono">
                    {problem.id}
                  </td>
                  <td className="px-6 py-4">
                    <a
                      href={`/problem/${problem.id}`}
                      className="text-sm font-medium text-slate-200 group-hover:text-emerald-400 transition-colors"
                    >
                      {problem.title}
                    </a>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getDifficultyStyle(
                        problem.difficulty
                      )}`}
                    >
                      {problem.difficulty}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            parseFloat(problem.acceptance) > 50
                              ? "bg-emerald-500"
                              : parseFloat(problem.acceptance) > 30
                              ? "bg-amber-500"
                              : "bg-rose-500"
                          }`}
                          style={{ width: problem.acceptance }}
                        />
                      </div>
                      <span className="text-xs text-slate-400">
                        {problem.acceptance}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {problem.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-slate-800 text-slate-400 text-xs rounded-md border border-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                      {problem.tags.length > 2 && (
                        <span className="px-2 py-0.5 text-slate-500 text-xs">
                          +{problem.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3 mb-6">
          {paginatedProblems.map((problem) => (
            <a
              key={problem.id}
              href={`/problem/${problem.id}`}
              className="block p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  {getStatusIcon(problem.status)}
                  <div>
                    <p className="text-sm font-medium text-slate-200">
                      {problem.id}. {problem.title}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 text-xs font-medium rounded-full border ${getDifficultyStyle(
                    problem.difficulty
                  )}`}
                >
                  {problem.difficulty}
                </span>
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="flex flex-wrap gap-1.5">
                  {problem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-slate-800 text-slate-400 text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-slate-500">
                  {problem.acceptance}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Empty State */}
        {filteredProblems.length === 0 && (
          <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl mb-6">
            <Search className="w-12 h-12 text-slate-700 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-300 mb-2">
              No problems found
            </h3>
            <p className="text-sm text-slate-500">
              Try adjusting your filters or search query
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setDifficultyFilter("All");
                setStatusFilter("All");
                setTagFilter("All");
                setCurrentPage(1);
              }}
              className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm rounded-lg transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Page {currentPage} of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) pageNum = i + 1;
                else if (currentPage <= 3) pageNum = i + 1;
                else if (currentPage >= totalPages - 2)
                  pageNum = totalPages - 4 + i;
                else pageNum = currentPage - 2 + i;

                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === pageNum
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center">
              <Code2 className="w-4 h-4 text-slate-950" />
            </div>
            <span className="font-semibold text-sm">
              Code<span className="text-emerald-400">Master</span>
            </span>
          </div>
          <p className="text-sm text-slate-600">
            © 2026 CodeMaster. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}