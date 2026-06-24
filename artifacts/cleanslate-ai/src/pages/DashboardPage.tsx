import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { StatsCard } from "@/components/StatsCard";
import { ReputationGauge } from "@/components/ReputationGauge";
import { RiskDistribution } from "@/components/RiskDistribution";
import { ActivityChart } from "@/components/ActivityChart";
import { PostCard } from "@/components/PostCard";
import { dummyPosts, dummyStats } from "@/data/dummyPosts";

const TABS = ["All", "High Risk", "Review", "Safe"] as const;
type Tab = typeof TABS[number];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>("All");

  const filteredPosts = dummyPosts.filter((p) => {
    if (activeTab === "All") return true;
    if (activeTab === "High Risk") return p.riskLevel === "red";
    if (activeTab === "Review") return p.riskLevel === "yellow";
    if (activeTab === "Safe") return p.riskLevel === "green";
    return true;
  });

  const tabCounts = {
    All: dummyPosts.length,
    "High Risk": dummyPosts.filter((p) => p.riskLevel === "red").length,
    Review: dummyPosts.filter((p) => p.riskLevel === "yellow").length,
    Safe: dummyPosts.filter((p) => p.riskLevel === "green").length,
  };

  const tabColors: Record<Tab, string> = {
    All: "",
    "High Risk": "text-destructive",
    Review: "text-yellow-500",
    Safe: "text-emerald-500",
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-foreground">Overview</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Reddit account reputation report for <span className="text-foreground font-medium">u/john_doe</span>
            </p>
          </motion.div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              title="Reputation Score"
              value={dummyStats.reputationScore}
              suffix="/100"
              subtitle="Moderate Risk"
              valueColor="indigo"
            />
            <StatsCard
              title="Posts Scanned"
              value={dummyStats.totalPostsScanned}
              subtitle="Total analyzed"
            />
            <StatsCard
              title="High Risk"
              value={dummyStats.highRisk}
              subtitle="Immediate action needed"
              valueColor="red"
            />
            <StatsCard
              title="Needs Review"
              value={dummyStats.needsReview}
              subtitle="Moderate concern"
              valueColor="amber"
            />
          </div>

          {/* Charts row */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Left: gauge + score breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-xl p-6"
              data-testid="reputation-gauge-card"
            >
              <h3 className="text-sm font-semibold text-foreground mb-4">Reputation Breakdown</h3>
              <div className="flex flex-col items-center">
                <ReputationGauge score={dummyStats.reputationScore} />

                <div className="w-full mt-4 space-y-3">
                  {[
                    { label: "Overall Score", value: dummyStats.reputationScore, color: "bg-primary" },
                    { label: "Professional Risk", value: dummyStats.professionalRisk, color: "bg-yellow-500" },
                    { label: "Recruiter View", value: dummyStats.recruiterView, color: "bg-emerald-500" },
                  ].map(({ label, value, color }) => (
                    <div key={label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">{label}</span>
                        <span className="text-foreground font-semibold">{value}</span>
                      </div>
                      <div className="h-1.5 bg-border rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${value}%` }}
                          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                          className={`h-full ${color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: donut + timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-card border border-border rounded-xl p-6 space-y-6"
              data-testid="risk-charts-card"
            >
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">Risk Distribution</h3>
                <RiskDistribution
                  highRisk={dummyStats.highRisk}
                  review={dummyStats.needsReview}
                  safe={dummyStats.safe}
                />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">Activity Timeline</h3>
                <ActivityChart data={dummyStats.activityData} />
              </div>
            </motion.div>
          </div>

          {/* Flagged Posts */}
          <div data-testid="flagged-posts-section">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <h2 className="text-base font-semibold text-foreground">Posts Requiring Attention</h2>
              <div className="flex items-center gap-2 text-xs text-muted-foreground bg-card border border-border rounded-lg px-3 py-2 cursor-pointer hover:border-primary/40 transition-colors">
                Sort by: Risk Score
                <ChevronDown size={12} />
              </div>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-1 mb-6 bg-card/60 border border-border rounded-xl p-1 w-fit">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  data-testid={`tab-${tab.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                    activeTab === tab
                      ? "text-foreground"
                      : `text-muted-foreground hover:text-foreground ${tabColors[tab]}`
                  }`}
                >
                  {activeTab === tab && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute inset-0 bg-primary/15 border border-primary/30 rounded-lg"
                    />
                  )}
                  <span className="relative">
                    {tab}
                    <span className="ml-1.5 text-muted-foreground">
                      {tabCounts[tab]}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPosts.map((post, index) => (
                <PostCard key={post.id} post={post} index={index} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
