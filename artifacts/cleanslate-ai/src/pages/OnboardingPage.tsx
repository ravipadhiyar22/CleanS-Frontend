import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "wouter";

const professions = [
  { label: "Lawyer", icon: "⚖️" },
  { label: "Doctor", icon: "🩺" },
  { label: "Teacher", icon: "📚" },
  { label: "Software Engineer", icon: "💻" },
  { label: "Executive", icon: "📈" },
  { label: "Student", icon: "🎓" },
  { label: "Influencer", icon: "📱" },
  { label: "Finance", icon: "🏦" },
  { label: "Government", icon: "🏛️" },
  { label: "Creative", icon: "🎨" },
  { label: "Healthcare", icon: "🏥" },
  { label: "Other", icon: "✦" },
];

const scanGoals = [
  { label: "Job application background check", desc: "Preparing for a hiring process" },
  { label: "Promotion or leadership opportunity", desc: "Moving into a higher-visibility role" },
  { label: "Public profile cleanup", desc: "General digital hygiene" },
  { label: "Client-facing professional image", desc: "Clients may research you" },
  { label: "General personal cleanup", desc: "Peace of mind" },
];

const strictnessOptions = [
  { label: "Conservative", desc: "Flag anything questionable" },
  { label: "Balanced", desc: "Flag clear risks only" },
  { label: "Lenient", desc: "Serious issues only" },
];

const pageVariants = {
  enter: { opacity: 0, x: 20 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [selectedProfession, setSelectedProfession] = useState<string | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [strictness, setStrictness] = useState("Balanced");
  const [, setLocation] = useLocation();

  const toggleGoal = (goal: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#09090B",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: "80px",
        paddingBottom: "80px",
        paddingLeft: "24px",
        paddingRight: "24px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "480px" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "1px", marginBottom: "48px" }}>
          <span style={{ fontSize: "14px", fontWeight: 500, color: "#FAFAFA" }}>CleanSlate</span>
          <span style={{ fontSize: "14px", fontWeight: 500, color: "#6366F1" }}>AI</span>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {/* Step indicator */}
              <p style={{ fontSize: "12px", color: "#3F3F46", marginBottom: "24px" }}>
                Step 1 of 2
              </p>

              <h1
                style={{
                  fontSize: "24px",
                  fontWeight: 400,
                  color: "#FAFAFA",
                  marginBottom: "8px",
                  letterSpacing: "-0.01em",
                }}
              >
                What's your profession?
              </h1>
              <p style={{ fontSize: "14px", color: "#71717A", marginBottom: "32px", lineHeight: 1.5 }}>
                This lets us calibrate risk thresholds to your specific field.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "8px",
                  marginBottom: "32px",
                }}
              >
                {professions.map(({ label, icon }) => {
                  const isSelected = selectedProfession === label;
                  return (
                    <button
                      key={label}
                      onClick={() => setSelectedProfession(label)}
                      data-testid={`profession-${label.toLowerCase().replace(/\s+/g, "-")}`}
                      style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        gap: "6px",
                        padding: "12px 16px",
                        backgroundColor: "#111113",
                        border: isSelected ? "1px solid #6366F1" : "1px solid #27272A",
                        borderRadius: "8px",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "border-color 0.15s",
                      }}
                      onMouseEnter={(e) => {
                        if (!isSelected) e.currentTarget.style.borderColor = "#3F3F46";
                      }}
                      onMouseLeave={(e) => {
                        if (!isSelected) e.currentTarget.style.borderColor = "#27272A";
                      }}
                    >
                      {isSelected && (
                        <div
                          style={{
                            position: "absolute",
                            top: "6px",
                            right: "6px",
                            width: "14px",
                            height: "14px",
                            backgroundColor: "#6366F1",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                            <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      )}
                      <span style={{ fontSize: "18px" }}>{icon}</span>
                      <span style={{ fontSize: "13px", color: isSelected ? "#FAFAFA" : "#71717A" }}>
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {selectedProfession && (
                  <motion.button
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => setStep(2)}
                    data-testid="btn-continue"
                    style={{
                      width: "100%",
                      height: "40px",
                      backgroundColor: "#6366F1",
                      border: "none",
                      borderRadius: "6px",
                      color: "#FFFFFF",
                      fontSize: "14px",
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#4F46E5")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6366F1")}
                  >
                    Continue →
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <p style={{ fontSize: "12px", color: "#3F3F46", marginBottom: "24px" }}>
                Step 2 of 2
              </p>

              <h1
                style={{
                  fontSize: "24px",
                  fontWeight: 400,
                  color: "#FAFAFA",
                  marginBottom: "8px",
                  letterSpacing: "-0.01em",
                }}
              >
                What are you scanning for?
              </h1>
              <p style={{ fontSize: "14px", color: "#71717A", marginBottom: "32px", lineHeight: 1.5 }}>
                Select all that apply. This shapes how we interpret risk.
              </p>

              {/* Goals list */}
              <div style={{ marginBottom: "32px" }}>
                {scanGoals.map(({ label, desc }) => {
                  const isSelected = selectedGoals.includes(label);
                  return (
                    <button
                      key={label}
                      onClick={() => toggleGoal(label)}
                      data-testid={`goal-${label.toLowerCase().replace(/\s+/g, "-").substring(0, 20)}`}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "12px",
                        padding: "12px 0",
                        backgroundColor: "transparent",
                        border: "none",
                        borderBottom: "1px solid #1C1C1F",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <div
                        style={{
                          width: "16px",
                          height: "16px",
                          border: isSelected ? "none" : "1px solid #27272A",
                          borderRadius: "4px",
                          backgroundColor: isSelected ? "#6366F1" : "transparent",
                          flexShrink: 0,
                          marginTop: "1px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "background-color 0.15s",
                        }}
                      >
                        {isSelected && (
                          <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                            <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <div style={{ fontSize: "14px", color: "#FAFAFA", lineHeight: 1.4 }}>{label}</div>
                        <div style={{ fontSize: "12px", color: "#71717A", marginTop: "2px" }}>{desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Strictness */}
              <div style={{ marginBottom: "32px" }}>
                <p style={{ fontSize: "13px", color: "#71717A", marginBottom: "12px", fontWeight: 500 }}>
                  Scan strictness
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                  {strictnessOptions.map(({ label, desc }) => {
                    const isSelected = strictness === label;
                    return (
                      <button
                        key={label}
                        onClick={() => setStrictness(label)}
                        data-testid={`strictness-${label.toLowerCase()}`}
                        style={{
                          padding: "10px 12px",
                          backgroundColor: "#111113",
                          border: isSelected ? "1px solid #6366F1" : "1px solid #27272A",
                          borderRadius: "8px",
                          cursor: "pointer",
                          textAlign: "left",
                          transition: "border-color 0.15s",
                        }}
                      >
                        <div style={{ fontSize: "13px", fontWeight: 500, color: "#FAFAFA", marginBottom: "3px" }}>
                          {label}
                        </div>
                        <div style={{ fontSize: "11px", color: "#71717A" }}>{desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => setLocation("/scanning")}
                data-testid="btn-start-scan"
                style={{
                  width: "100%",
                  height: "40px",
                  backgroundColor: "#6366F1",
                  border: "none",
                  borderRadius: "6px",
                  color: "#FFFFFF",
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#4F46E5")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6366F1")}
              >
                Start my scan →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
