import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

const DUMMY_POST_TITLES = [
  "What's your unpopular opinion about your industry?",
  "TIFU at work today — absolutely embarrassing",
  "Anyone else feel like they're faking it until they make it?",
  "Hot take: remote work is overrated",
  "Just got my first promotion! Tips for the new role?",
  "Rant: toxic coworkers are killing me",
  "Finally finished my side project — sharing the journey",
  "Is it normal to hate Mondays this much?",
  "Open source contribution milestone hit!",
  "Confession: I haven't read the team docs in months",
];

const AI_MESSAGES = [
  "Checking for offensive language...",
  "Evaluating political content...",
  "Assessing professional risk...",
  "Comparing against your role profile...",
];

export default function ScanningPage() {
  const [, setLocation] = useLocation();
  const [phase, setPhase] = useState(1);
  const [fetchProgress, setFetchProgress] = useState(0);
  const [analyzeProgress, setAnalyzeProgress] = useState(0);
  const [visibleTitles, setVisibleTitles] = useState<string[]>([]);
  const [aiMessageIndex, setAiMessageIndex] = useState(0);

  // Auto-redirect after 8 seconds
  useEffect(() => {
    const timer = setTimeout(() => setLocation("/dashboard"), 8000);
    return () => clearTimeout(timer);
  }, [setLocation]);

  // Phase 1: fetch progress
  useEffect(() => {
    const interval = setInterval(() => {
      setFetchProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setPhase(2);
          return 100;
        }
        return p + 2.5;
      });
    }, 60);
    return () => clearInterval(interval);
  }, []);

  // Phase 1: live post feed
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setVisibleTitles((prev) => {
        const next = [DUMMY_POST_TITLES[i % DUMMY_POST_TITLES.length], ...prev].slice(0, 5);
        return next;
      });
      i++;
    }, 300);
    return () => clearInterval(interval);
  }, []);

  // Phase 2: analyze progress
  useEffect(() => {
    if (phase !== 2) return;
    const interval = setInterval(() => {
      setAnalyzeProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 1.5;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [phase]);

  // Phase 2: rotate AI messages
  useEffect(() => {
    if (phase !== 2) return;
    const interval = setInterval(() => {
      setAiMessageIndex((i) => (i + 1) % AI_MESSAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [phase]);

  const fetchCount = Math.round((fetchProgress / 100) * 200);
  const analyzeCount = Math.round((analyzeProgress / 100) * 200);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="flex items-center gap-2 justify-center mb-10">
          <span className="text-xl font-bold text-foreground">CleanSlate</span>
          <span className="w-2 h-2 rounded-full bg-primary inline-block" />
          <span className="text-xl font-bold text-primary">AI</span>
        </div>

        {/* Avatar + username */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center text-2xl font-bold text-primary mb-3">
            JD
          </div>
          <p className="text-sm text-muted-foreground">
            Scanning <span className="text-foreground font-semibold">u/john_doe</span>'s history
          </p>
        </div>

        {/* Phases */}
        <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
          {/* Phase 1 */}
          <div data-testid="scan-phase-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    phase === 1 ? "bg-primary animate-pulse" : "bg-emerald-500"
                  }`}
                />
                Fetching Reddit History
              </span>
              <span className="text-xs text-muted-foreground">
                {fetchCount} / 200
              </span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden mb-3">
              <motion.div
                className="h-full bg-primary rounded-full"
                style={{ width: `${fetchProgress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            {/* Live feed */}
            <div className="space-y-1 h-28 overflow-hidden">
              <AnimatePresence>
                {visibleTitles.map((title, i) => (
                  <motion.div
                    key={title + i}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1 - i * 0.18, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-xs text-muted-foreground truncate py-0.5"
                  >
                    <span className="text-primary/50 mr-2">→</span>
                    {title}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Phase 2 */}
          <div
            className={`transition-opacity duration-500 ${phase === 2 ? "opacity-100" : "opacity-40"}`}
            data-testid="scan-phase-2"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    phase === 2 ? "bg-primary animate-pulse" : "bg-border"
                  }`}
                />
                AI Reputation Analysis
              </span>
              <span className="text-xs text-muted-foreground">
                {analyzeCount} / 200
              </span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden mb-3">
              <motion.div
                className="h-full bg-indigo-400 rounded-full"
                style={{ width: `${analyzeProgress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            {phase === 2 && (
              <AnimatePresence mode="wait">
                <motion.p
                  key={aiMessageIndex}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs text-muted-foreground italic"
                >
                  {AI_MESSAGES[aiMessageIndex]}
                </motion.p>
              </AnimatePresence>
            )}
          </div>
        </div>

        <div className="text-center mt-6">
          <p className="text-xs text-muted-foreground">~2 minutes remaining</p>
          <p className="text-xs text-muted-foreground/50 mt-1">Redirecting to your dashboard shortly...</p>
        </div>
      </div>
    </div>
  );
}
