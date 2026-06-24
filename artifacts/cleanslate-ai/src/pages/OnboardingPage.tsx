import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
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
  "Job application background check",
  "Promotion or leadership opportunity",
  "Public profile cleanup",
  "Client-facing professional image",
  "General personal cleanup",
];

const strictnessOptions = [
  { label: "Conservative", desc: "Flag anything questionable" },
  { label: "Balanced", desc: "Flag clear risks only" },
  { label: "Lenient", desc: "Flag only serious issues" },
];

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
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        {/* Logo */}
        <div className="flex items-center gap-2 justify-center mb-8">
          <span className="text-xl font-bold text-foreground">CleanSlate</span>
          <span className="w-2 h-2 rounded-full bg-primary inline-block" />
          <span className="text-xl font-bold text-primary">AI</span>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-muted-foreground mb-2">
            <span>Step {step} of 2</span>
            <span>{step === 1 ? "Profession" : "Preferences"}</span>
          </div>
          <div className="h-1 bg-border rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              animate={{ width: step === 1 ? "50%" : "100%" }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-2xl p-8">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-xl font-bold text-foreground mb-2">
                  What is your profession?
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  We calibrate risk scores based on your field.
                </p>

                <div className="grid grid-cols-3 gap-3 mb-8">
                  {professions.map(({ label, icon }) => (
                    <button
                      key={label}
                      onClick={() => setSelectedProfession(label)}
                      data-testid={`profession-${label.toLowerCase().replace(/\s+/g, "-")}`}
                      className={`relative flex flex-col items-center gap-2 p-3 rounded-xl border text-xs font-medium transition-all duration-200 ${
                        selectedProfession === label
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      {selectedProfession === label && (
                        <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                          <Check size={10} className="text-primary-foreground" />
                        </div>
                      )}
                      <span className="text-xl">{icon}</span>
                      <span className="text-center leading-tight">{label}</span>
                    </button>
                  ))}
                </div>

                <AnimatePresence>
                  {selectedProfession && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onClick={() => setStep(2)}
                      data-testid="btn-continue"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl transition-colors"
                    >
                      Continue
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-xl font-bold text-foreground mb-2">
                  What are you scanning for?
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Select all that apply to customize your risk profile.
                </p>

                <div className="space-y-2 mb-6">
                  {scanGoals.map((goal) => (
                    <button
                      key={goal}
                      onClick={() => toggleGoal(goal)}
                      data-testid={`goal-${goal.toLowerCase().replace(/\s+/g, "-").substring(0, 20)}`}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left text-sm transition-all duration-200 ${
                        selectedGoals.includes(goal)
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:border-primary/30"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          selectedGoals.includes(goal)
                            ? "border-primary bg-primary"
                            : "border-border"
                        }`}
                      >
                        {selectedGoals.includes(goal) && (
                          <Check size={10} className="text-primary-foreground" />
                        )}
                      </div>
                      {goal}
                    </button>
                  ))}
                </div>

                <div className="mb-8">
                  <p className="text-sm font-medium text-foreground mb-3">Scan strictness</p>
                  <div className="grid grid-cols-3 gap-2">
                    {strictnessOptions.map(({ label, desc }) => (
                      <button
                        key={label}
                        onClick={() => setStrictness(label)}
                        data-testid={`strictness-${label.toLowerCase()}`}
                        className={`p-3 rounded-xl border text-xs transition-all duration-200 ${
                          strictness === label
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border text-muted-foreground hover:border-primary/30"
                        }`}
                      >
                        <div className="font-semibold mb-0.5">{label}</div>
                        <div className="text-muted-foreground leading-tight">{desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setLocation("/scanning")}
                  data-testid="btn-start-scan"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  Start My Scan
                  <span>→</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
