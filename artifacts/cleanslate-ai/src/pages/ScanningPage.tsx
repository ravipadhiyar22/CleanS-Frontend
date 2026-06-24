import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "wouter";

const DUMMY_POST_TITLES = [
  "What's your unpopular opinion about your industry?",
  "TIFU at work today — absolutely embarrassing",
  "Anyone else feel like they're faking it until they make it?",
  "Hot take: remote work is overrated",
  "Just got my first promotion! Any tips?",
  "Rant: toxic coworkers are draining me",
  "Finally finished my side project — sharing the journey",
  "Is it normal to hate Mondays this much?",
  "Open source contribution milestone hit today",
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
  const [currentTitle, setCurrentTitle] = useState(DUMMY_POST_TITLES[0]);
  const [titleIndex, setTitleIndex] = useState(0);
  const [aiMessageIndex, setAiMessageIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLocation("/dashboard"), 8000);
    return () => clearTimeout(timer);
  }, [setLocation]);

  // Phase 1 progress
  useEffect(() => {
    const interval = setInterval(() => {
      setFetchProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setPhase(2), 300);
          return 100;
        }
        return p + 2;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Live post title cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((i) => {
        const next = (i + 1) % DUMMY_POST_TITLES.length;
        setCurrentTitle(DUMMY_POST_TITLES[next]);
        return next;
      });
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Phase 2 progress
  useEffect(() => {
    if (phase !== 2) return;
    const interval = setInterval(() => {
      setAnalyzeProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 1.5;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [phase]);

  // AI message rotation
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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{
        minHeight: "100vh",
        backgroundColor: "#09090B",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "120px",
        paddingLeft: "24px",
        paddingRight: "24px",
      }}
    >
      {/* Avatar */}
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: "#27272A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "14px",
          color: "#71717A",
          marginBottom: "16px",
          fontWeight: 500,
        }}
      >
        u
      </div>
      <p style={{ fontSize: "15px", color: "#FAFAFA", marginBottom: "4px" }}>u/john_doe</p>
      <p style={{ fontSize: "13px", color: "#71717A", marginBottom: "64px" }}>
        Analyzing Reddit history
      </p>

      {/* Progress section */}
      <div style={{ width: "100%", maxWidth: "320px" }}>

        {/* Phase 1 */}
        <div style={{ marginBottom: "40px" }} data-testid="scan-phase-1">
          <p style={{ fontSize: "12px", color: "#71717A", marginBottom: "12px" }}>
            Phase 1 of 2 — Fetching posts
          </p>
          <div style={{ marginBottom: "4px" }}>
            <span style={{ fontSize: "32px", fontWeight: 400, color: "#FAFAFA" }}>
              {fetchCount}
            </span>
            <span style={{ fontSize: "20px", color: "#3F3F46" }}> / 200</span>
          </div>
          <p style={{ fontSize: "12px", color: "#71717A", marginBottom: "16px" }}>posts fetched</p>

          <div
            style={{
              width: "100%",
              height: "2px",
              backgroundColor: "#1C1C1F",
              borderRadius: "0",
              overflow: "hidden",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                height: "100%",
                backgroundColor: "#6366F1",
                width: `${fetchProgress}%`,
                transition: "width 0.3s linear",
              }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={currentTitle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{ fontSize: "13px", color: "#3F3F46", fontStyle: "italic", height: "20px" }}
            >
              {currentTitle}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Phase 2 */}
        <div
          style={{ opacity: phase === 2 ? 1 : 0.3, transition: "opacity 0.4s" }}
          data-testid="scan-phase-2"
        >
          <p style={{ fontSize: "12px", color: "#71717A", marginBottom: "12px" }}>
            Phase 2 of 2 — AI analysis
          </p>
          <div style={{ marginBottom: "4px" }}>
            <span style={{ fontSize: "32px", fontWeight: 400, color: "#FAFAFA" }}>
              {analyzeCount}
            </span>
            <span style={{ fontSize: "20px", color: "#3F3F46" }}> / 200</span>
          </div>
          <p style={{ fontSize: "12px", color: "#71717A", marginBottom: "16px" }}>analyzed</p>

          <div
            style={{
              width: "100%",
              height: "2px",
              backgroundColor: "#1C1C1F",
              borderRadius: "0",
              overflow: "hidden",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                height: "100%",
                backgroundColor: "#6366F1",
                width: `${analyzeProgress}%`,
                transition: "width 0.3s linear",
              }}
            />
          </div>

          {phase === 2 && (
            <AnimatePresence mode="wait">
              <motion.p
                key={aiMessageIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ fontSize: "13px", color: "#71717A", height: "20px" }}
              >
                {AI_MESSAGES[aiMessageIndex]}
              </motion.p>
            </AnimatePresence>
          )}
        </div>

        <p style={{ fontSize: "12px", color: "#3F3F46", marginTop: "48px" }}>
          ~2 min remaining
        </p>
      </div>
    </motion.div>
  );
}
