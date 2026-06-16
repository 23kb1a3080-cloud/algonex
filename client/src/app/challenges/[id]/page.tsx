"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, RefreshCw, ChevronDown, CheckCircle, XCircle, Lightbulb, MessageSquare } from "lucide-react";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

const problem = {
  id: 1,
  title: "Two Sum",
  difficulty: "Easy",
  acceptance: 72,
  description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
  examples: [
    { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
    { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
  ],
  constraints: [
    "2 <= nums.length <= 10^4",
    "-10^9 <= nums[i] <= 10^9",
    "-10^9 <= target <= 10^9",
    "Only one valid answer exists.",
  ],
  starterCode: {
    javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    // Your solution here
    
};`,
    python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        # Your solution here
        pass`,
    cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Your solution here
    }
};`,
  },
};

const testCases = [
  { input: "[2,7,11,15], 9", expected: "[0,1]" },
  { input: "[3,2,4], 6", expected: "[1,2]" },
  { input: "[3,3], 6", expected: "[0,1]" },
];

export default function ChallengePage() {
  const [lang, setLang] = useState<"javascript" | "python" | "cpp">("javascript");
  const [code, setCode] = useState(problem.starterCode.javascript);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<null | { passed: boolean; output: string; expected: string }[]>(null);
  const [activeTab, setActiveTab] = useState<"description" | "hints" | "discussion">("description");

  const runCode = async () => {
    setRunning(true);
    await new Promise((r) => setTimeout(r, 1500));
    setResults(testCases.map((tc, i) => ({
      passed: i < 2,
      output: i < 2 ? tc.expected : "[0,0]",
      expected: tc.expected,
    })));
    setRunning(false);
  };

  const handleLangChange = (l: "javascript" | "python" | "cpp") => {
    setLang(l);
    setCode(problem.starterCode[l]);
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-brand-darker pt-16 flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-brand-border bg-brand-surface">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-white">{problem.id}. {problem.title}</span>
          <span className="text-xs px-2 py-0.5 rounded border text-green-400 bg-green-500/10 border-green-500/30">
            {problem.difficulty}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={lang}
            onChange={(e) => handleLangChange(e.target.value as "javascript" | "python" | "cpp")}
            className="text-sm bg-brand-surface border border-brand-border rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-brand-primary"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
          </select>
        </div>
      </div>

      {/* Main split */}
      <div className="flex flex-col lg:flex-row flex-1 min-h-0">
        {/* Left — Problem */}
        <div className="w-full lg:w-[45%] border-r border-brand-border flex flex-col">
          <div className="flex border-b border-brand-border">
            {(["description", "hints", "discussion"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-sm capitalize transition-colors ${
                  activeTab === tab ? "text-white border-b-2 border-brand-primary" : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === "description" && (
              <div className="prose prose-invert prose-sm max-w-none">
                <h1 className="font-display font-bold text-2xl text-white mb-2">
                  {problem.id}. {problem.title}
                </h1>
                <div className="flex items-center gap-3 mb-6 text-sm text-gray-500">
                  <span className="text-green-400">Easy</span>
                  <span>{problem.acceptance}% acceptance</span>
                </div>
                <p className="text-gray-300 leading-relaxed mb-6 whitespace-pre-line">{problem.description}</p>

                {problem.examples.map((ex, i) => (
                  <div key={i} className="mb-4">
                    <p className="font-medium text-white mb-2">Example {i + 1}:</p>
                    <div className="bg-brand-surface rounded-xl p-4 text-sm font-mono">
                      <p className="text-gray-400"><span className="text-brand-secondary">Input:</span> {ex.input}</p>
                      <p className="text-gray-400"><span className="text-brand-secondary">Output:</span> {ex.output}</p>
                      {ex.explanation && (
                        <p className="text-gray-500 mt-1"><span>Explanation:</span> {ex.explanation}</p>
                      )}
                    </div>
                  </div>
                ))}

                <div>
                  <p className="font-medium text-white mb-2">Constraints:</p>
                  <ul className="space-y-1">
                    {problem.constraints.map((c) => (
                      <li key={c} className="text-gray-400 text-sm flex items-start gap-2">
                        <span className="text-brand-primary mt-1">•</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "hints" && (
              <div className="space-y-4">
                <div className="glass rounded-xl border border-brand-border p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm font-medium text-white">Hint 1</span>
                  </div>
                  <p className="text-sm text-gray-400">A really brute force way would be to search for all possible pairs of numbers but that would be too slow.</p>
                </div>
                <div className="glass rounded-xl border border-brand-border p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm font-medium text-white">Hint 2</span>
                  </div>
                  <p className="text-sm text-gray-400">Try using a hash map. For each number, check if <code className="text-brand-primary">target - num</code> exists in the map.</p>
                </div>
              </div>
            )}

            {activeTab === "discussion" && (
              <div className="flex items-center justify-center py-16 text-gray-500">
                <MessageSquare className="w-8 h-8 mr-2" />
                Sign in to view discussions
              </div>
            )}
          </div>
        </div>

        {/* Right — Editor */}
        <div className="flex-1 flex flex-col min-h-[500px]">
          <div className="flex-1 min-h-0">
            <MonacoEditor
              height="100%"
              language={lang === "cpp" ? "cpp" : lang}
              value={code}
              onChange={(v) => setCode(v || "")}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily: "JetBrains Mono, monospace",
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                lineNumbers: "on",
                renderLineHighlight: "all",
                padding: { top: 12 },
              }}
            />
          </div>

          {/* Test results */}
          {results && (
            <div className="border-t border-brand-border p-4 bg-brand-surface max-h-48 overflow-y-auto">
              <p className="text-sm font-medium text-white mb-3">
                Test Results: {results.filter((r) => r.passed).length}/{results.length} passed
              </p>
              <div className="space-y-2">
                {results.map((r, i) => (
                  <div key={i} className={`flex items-center gap-3 p-2 rounded-lg text-sm ${r.passed ? "bg-green-500/10" : "bg-red-500/10"}`}>
                    {r.passed ? (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-400" />
                    )}
                    <span className={r.passed ? "text-green-400" : "text-red-400"}>
                      Case {i + 1}: {r.passed ? "Passed" : `Expected ${r.expected}, got ${r.output}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom bar */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-brand-border bg-brand-surface">
            <button
              onClick={() => setCode(problem.starterCode[lang])}
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Reset
            </button>
            <div className="flex gap-3">
              <button
                onClick={runCode}
                disabled={running}
                className="flex items-center gap-2 px-5 py-2 glass border border-brand-border text-white text-sm font-medium rounded-xl hover:border-brand-primary/50 transition-all disabled:opacity-50"
              >
                {running ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                Run
              </button>
              <button
                onClick={runCode}
                disabled={running}
                className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all disabled:opacity-50"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
