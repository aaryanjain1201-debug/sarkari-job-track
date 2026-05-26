"use client";

import { useState } from "react";
import { CheckCircle, XCircle, Clock, Trophy, ChevronRight, RotateCcw } from "lucide-react";
import Link from "next/link";

// Free forever — static mock test questions
// Can earn via affiliate links in results/sponsored content

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number; // index
  explanation: string;
  category: string;
}

const mockQuestions: Question[] = [
  {
    id: 1,
    question: "SSC CGL mein Tier 1 exam mein total kitne questions hote hain?",
    options: ["100", "200", "150", "75"],
    correct: 0,
    explanation: "SSC CGL Tier 1 mein 100 questions hote hain — 25 each from Reasoning, GK, Mathematics, and English.",
    category: "SSC",
  },
  {
    id: 2,
    question: "IBPS PO exam mein negative marking kitni hoti hai?",
    options: ["0.25 marks", "0.50 marks", "1 mark", "No negative marking"],
    correct: 0,
    explanation: "IBPS PO me har galat answer ke liye 0.25 marks ka penalty hota hai.",
    category: "Banking",
  },
  {
    id: 3,
    question: "RRB NTPC mein CBT-1 ke liye time duration kitna hota hai?",
    options: ["60 minutes", "90 minutes", "120 minutes", "45 minutes"],
    correct: 1,
    explanation: "RRB NTPC CBT-1 exam 90 minutes ka hota hai. 100 questions hain.",
    category: "Railway",
  },
  {
    id: 4,
    question: "UPSC Civil Services Prelims mein GS Paper mein total questions kitne hote hain?",
    options: ["80", "100", "120", "90"],
    correct: 1,
    explanation: "UPSC Prelims GS Paper-1 mein 100 MCQs hote hain. CSAT mein bhi 80 questions.",
    category: "UPSC",
  },
  {
    id: 5,
    question: "Indian Constitution ka longest written constitution kaunsa hai?",
    options: ["USA", "India", "UK", "Australia"],
    correct: 1,
    explanation: "Indian Constitution world ka sabse bada written constitution hai — 448 articles, 12 schedules, 5 appendices.",
    category: "GK",
  },
  {
    id: 6,
    question: "SSC CHSL ke liye minimum qualification kya hai?",
    options: ["10th", "12th", "Graduate", "Post Graduate"],
    correct: 1,
    explanation: "SSC CHSL (10+2) ke liye minimum qualification 12th pass hona chahiye.",
    category: "SSC",
  },
  {
    id: 7,
    question: "Bank PO exam mein Reasoning section mein commonly kitne questions aate hain?",
    options: ["20", "25", "35", "40"],
    correct: 2,
    explanation: "Bank PO prelims me Reasoning section mein usually 35 questions hote hain.",
    category: "Banking",
  },
  {
    id: 8,
    question: "Police constable recruitment ke liye minimum age limit kitni hoti hai?",
    options: ["16", "18", "21", "25"],
    correct: 1,
    explanation: "Most police constable recruitments ke liye minimum age 18 years hoti hai.",
    category: "Police",
  },
  {
    id: 9,
    question: "General Knowledge mein Static GK kis se related hai?",
    options: ["Current Affairs", "History & Geography", "Sports", "Politics"],
    correct: 1,
    explanation: "Static GK: History, Geography, Constitution, Polity, Economy — ye sab fixed knowledge hoti hai.",
    category: "GK",
  },
  {
    id: 10,
    question: "Railway Group D exam mein GK section mein approximately kitna weightage hota hai?",
    options: ["10%", "20%", "40%", "60%"],
    correct: 1,
    explanation: "RRB Group D exam mein GK section ka weightage approximately 20% hota hai.",
    category: "Railway",
  },
];

const categories = ["All", "SSC", "Banking", "Railway", "UPSC", "Police", "GK"];

export default function MockTestsPage() {
  const [started, setStarted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { selected: number; correct: boolean }>>({});
  const [showResult, setShowResult] = useState(false);
  const [timer, setTimer] = useState(0);

  const filteredQuestions =
    selectedCategory === "All"
      ? mockQuestions
      : mockQuestions.filter((q) => q.category === selectedCategory);

  function handleStart() {
    setStarted(true);
    setCurrentQ(0);
    setScore(0);
    setAnswers({});
    setShowResult(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setTimer(0);
  }

  function handleAnswer(index: number) {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    const isCorrect = index === filteredQuestions[currentQ].correct;
    if (isCorrect) {
      setScore((s) => s + 1);
    }
    setAnswers((prev) => ({
      ...prev,
      [q.id]: { selected: index, correct: isCorrect },
    }));
    setShowExplanation(true);
  }

  function handleNext() {
    if (currentQ < filteredQuestions.length - 1) {
      setCurrentQ((c) => c + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setShowResult(true);
    }
  }

  const progress = ((currentQ + 1) / filteredQuestions.length) * 100;

  if (!started) {
    return (
      <div className="min-h-screen pt-24 pb-12">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-center mb-2">
            <span className="text-gradient-orange">Free Mock Tests</span>
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Practice karke apni preparation check karein — bilkul free!
          </p>

          {/* Category selection */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-[#FF6B35] text-white"
                    : "bg-[#112240] text-[#8892B0] hover:text-white border border-[#233554]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="glass-card p-8 text-center">
            <Trophy className="w-16 h-16 text-[#FF6B35] mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">
              {filteredQuestions.length} Questions
            </h2>
            <p className="text-muted-foreground mb-2">
              {selectedCategory === "All" ? "Sabhi categories" : selectedCategory} se {filteredQuestions.length} questions
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              Apni knowledge test karein. Har question ka explanation bhi milega.
            </p>
            <button
              onClick={handleStart}
              className="px-8 py-3 bg-[#FF6B35] hover:bg-[#e55a2b] text-white font-medium rounded-full transition-colors"
            >
              Start Mock Test
            </button>
          </div>

          {/* Affiliate promo */}
          <div className="mt-8 glass-card p-6 text-center">
            <p className="text-sm font-medium text-white mb-2">Visit karein hamari study partner sites:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: "Testbook (16000+ Tests)", link: "https://testbook.com" },
                { name: "Unacademy (Live Classes)", link: "https://unacademy.com/goal/ssc-exams" },
                { name: "Adda247 (#1 Study App)", link: "https://www.adda247.com" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#112240] border border-[#233554] rounded-lg text-xs text-[#FF6B35] hover:bg-[#233554] transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / filteredQuestions.length) * 100);
    const correctAnswers = score;
    const wrongAnswers = filteredQuestions.length - correctAnswers;

    return (
      <div className="min-h-screen pt-24 pb-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="glass-card p-8 text-center">
            <Trophy className={`w-20 h-20 mx-auto mb-4 ${percentage >= 70 ? "text-yellow-400" : percentage >= 40 ? "text-[#FF6B35]" : "text-red-400"}`} />
            <h1 className="text-3xl font-bold text-white mb-2">Test Complete!</h1>
            <div className="text-5xl font-bold text-[#FF6B35] mb-2">
              {correctAnswers}/{filteredQuestions.length}
            </div>
            <p className="text-lg text-muted-foreground mb-6">{percentage}% Score</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <p className="text-2xl font-bold text-green-400">{correctAnswers}</p>
                <p className="text-xs text-green-400">Correct</p>
              </div>
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-2xl font-bold text-red-400">{wrongAnswers}</p>
                <p className="text-xs text-red-400">Wrong</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleStart}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#FF6B35] hover:bg-[#e55a2b] text-white font-medium rounded-full transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Test
              </button>
              <Link
                href="/blog/exam-preparation-tips"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#112240] border border-[#233554] text-white font-medium rounded-full hover:bg-[#233554] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
                Exam Prep Tips
              </Link>
            </div>
          </div>

          {/* Review answers */}
          <div className="mt-8 space-y-4">
            <h3 className="text-lg font-semibold text-white">Review Answers</h3>
            {filteredQuestions.map((q, i) => {
              const answer = answers[q.id];
              return (
                <div key={q.id} className="glass-card p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground shrink-0">{i + 1}.</span>
                    <div className="flex-1">
                      <p className="text-sm text-white mb-2">{q.question}</p>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-muted-foreground">Answer:</span>
                        {answer?.correct ? (
                          <span className="text-xs text-green-400 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> {q.options[q.correct]}
                          </span>
                        ) : (
                          <span className="text-xs text-red-400 flex items-center gap-1">
                            <XCircle className="w-3 h-3" /> {q.options[answer?.selected ?? 0]} (Correct: {q.options[q.correct]})
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#8892B0]">{q.explanation}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const q = filteredQuestions[currentQ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">
              Question {currentQ + 1} of {filteredQuestions.length}
            </span>
            <span className="text-xs text-[#8892B0]">{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-1.5 bg-[#233554] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FF6B35] rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="glass-card p-6">
          <span className="inline-block px-2 py-0.5 rounded-full bg-[#FF6B35]/20 text-[#FF6B35] text-xs font-medium mb-3">
            {q.category}
          </span>
          <h2 className="text-lg font-semibold text-white mb-6">{q.question}</h2>

          <div className="space-y-3 mb-6">
            {q.options.map((option, i) => {
              const isSelected = selectedAnswer === i;
              const isCorrect = i === q.correct;
              const showResult = selectedAnswer !== null;

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  disabled={selectedAnswer !== null}
                  className={`w-full text-left p-4 rounded-lg border transition-all text-sm ${
                    showResult
                      ? isCorrect
                        ? "bg-green-500/10 border-green-500/50 text-green-400"
                        : isSelected && !isCorrect
                        ? "bg-red-500/10 border-red-500/50 text-red-400"
                        : "bg-[#112240] border-[#233554] text-[#8892B0] opacity-50"
                      : "bg-[#112240] border-[#233554] text-white hover:border-[#FF6B35] hover:bg-[#233554]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        showResult
                          ? isCorrect
                            ? "border-green-500 bg-green-500/20 text-green-400"
                            : isSelected && !isCorrect
                            ? "border-red-500 bg-red-500/20 text-red-400"
                            : "border-[#233554]"
                          : "border-[#233554]"
                      }`}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg mb-4">
              <p className="text-xs text-blue-400 font-medium mb-1">Explanation:</p>
              <p className="text-xs text-[#8892B0]">{q.explanation}</p>
            </div>
          )}

          <div className="flex justify-end">
            {selectedAnswer !== null && currentQ < filteredQuestions.length - 1 && (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#FF6B35] hover:bg-[#e55a2b] text-white text-sm font-medium rounded-full transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            {selectedAnswer !== null && currentQ === filteredQuestions.length - 1 && (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-full transition-colors"
              >
                <Trophy className="w-4 h-4" />
                View Result
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
