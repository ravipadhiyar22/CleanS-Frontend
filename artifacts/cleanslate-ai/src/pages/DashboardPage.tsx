import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { StatsCard } from "@/components/StatsCard";
import { RiskDistribution } from "@/components/RiskDistribution";
import { ActivityChart } from "@/components/ActivityChart";
import { PostCard } from "@/components/PostCard";
import { dummyPosts, dummyStats } from "@/data/dummyPosts";

const TABS = ["All", "High risk", "Review", "Safe"] as const;
type Tab = typeof TABS[number];

const tabCounts: Record<Tab, number> = {
  All: dummyPosts.length,
  "High risk": dummyPosts.filter((p) => p.riskLevel === "red").length,
  Review: dummyPosts.filter((p) => p.riskLevel === "yellow").length,
  Safe: dummyPosts.filter((p) => p.riskLevel === "green").length,
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>("All");

  const filteredPosts = dummyPosts.filter((p) => {
    if (activeTab === "All") return true;
    if (activeTab === "High risk") return p.riskLevel === "red";
    if (activeTab === "Review") return p.riskLevel === "yellow";
    if (activeTab === "Safe") return p.riskLevel === "green";
    return true;
  });

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#09090B" }}>
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

        {/* Topbar */}
        <div
          style={{
            height: "48px",
            borderBottom: "1px solid #1C1C1F",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: "15px", color: "#FAFAFA", fontWeight: 500 }}>Overview</span>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "12px", color: "#71717A" }}>Last scanned 2 hours ago</span>
            <button
              style={{
                fontSize: "12px",
                color: "#71717A",
                border: "1px solid #27272A",
                backgroundColor: "transparent",
                borderRadius: "4px",
                padding: "3px 8px",
                cursor: "pointer",
              }}
              data-testid="btn-rescan"
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FAFAFA")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#71717A")}
            >
              Rescan
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          style={{ flex: 1, padding: "24px", overflowY: "auto" }}
        >

          {/* Stats row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
              gap: "12px",
              marginBottom: "24px",
            }}
            data-testid="stats-row"
          >
            <StatsCard
              title="Reputation Score"
              value={dummyStats.reputationScore}
              suffix="/100"
              subtitle="Moderate risk"
              valueColor="indigo"
              large
            />
            <StatsCard title="Posts scanned" value={dummyStats.totalPostsScanned} subtitle="Total analyzed" />
            <StatsCard title="High risk" value={dummyStats.highRisk} subtitle="Immediate action" valueColor="red" />
            <StatsCard title="Need review" value={dummyStats.needsReview} subtitle="Moderate concern" valueColor="amber" />
          </div>

          {/* Two column section */}
          <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: "12px", marginBottom: "32px" }}>

            {/* Left: Score breakdown */}
            <div
              style={{
                backgroundColor: "#111113",
                border: "1px solid #27272A",
                borderRadius: "8px",
                padding: "20px",
              }}
              data-testid="score-breakdown-card"
            >
              <p style={{ fontSize: "13px", color: "#FAFAFA", fontWeight: 500, marginBottom: "20px" }}>
                Score breakdown
              </p>

              {[
                { label: "Overall", score: dummyStats.reputationScore },
                { label: "Professional risk", score: dummyStats.professionalRisk },
                { label: "Recruiter view", score: dummyStats.recruiterView },
              ].map(({ label, score }) => {
                const color = score >= 70 ? "#22C55E" : score >= 40 ? "#F59E0B" : "#EF4444";
                return (
                  <div key={label} style={{ marginBottom: "16px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "6px",
                      }}
                    >
                      <span style={{ fontSize: "13px", color: "#71717A" }}>{label}</span>
                      <span style={{ fontSize: "13px", color: "#FAFAFA" }}>{score}</span>
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: "2px",
                        backgroundColor: "#1C1C1F",
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${score}%` }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        style={{ height: "100%", backgroundColor: color }}
                      />
                    </div>
                  </div>
                );
              })}

              {/* Note box */}
              <div
                style={{
                  backgroundColor: "#111113",
                  borderLeft: "3px solid #6366F1",
                  borderRadius: "0 4px 4px 0",
                  padding: "10px 12px",
                  marginTop: "8px",
                }}
              >
                <span style={{ fontSize: "12px", color: "#71717A" }}>
                  Scanned as: Lawyer · Conservative mode
                </span>
              </div>
            </div>

            {/* Right: Content breakdown */}
            <div
              style={{
                backgroundColor: "#111113",
                border: "1px solid #27272A",
                borderRadius: "8px",
                padding: "20px",
              }}
              data-testid="content-breakdown-card"
            >
              <p style={{ fontSize: "13px", color: "#FAFAFA", fontWeight: 500, marginBottom: "20px" }}>
                Content breakdown
              </p>
              <RiskDistribution
                highRisk={dummyStats.highRisk}
                review={dummyStats.needsReview}
                safe={dummyStats.safe}
              />

              <div style={{ marginTop: "24px" }}>
                <p style={{ fontSize: "13px", color: "#FAFAFA", fontWeight: 500, marginBottom: "12px" }}>
                  Activity timeline
                </p>
                <ActivityChart data={dummyStats.activityData} />
              </div>
            </div>
          </div>

          {/* Posts section */}
          <div data-testid="flagged-posts-section">
            {/* Title row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "16px",
              }}
            >
              <span style={{ fontSize: "15px", color: "#FAFAFA", fontWeight: 500 }}>
                Posts requiring attention
              </span>
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12px",
                  color: "#71717A",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
                data-testid="btn-export"
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FAFAFA")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#71717A")}
              >
                <Download size={13} strokeWidth={1.5} />
                Export report
              </button>
            </div>

            {/* Tabs */}
            <div style={{ borderBottom: "1px solid #1C1C1F", marginBottom: "0", display: "flex", gap: "0" }}>
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  data-testid={`tab-${tab.toLowerCase().replace(/\s+/g, "-")}`}
                  style={{
                    fontSize: "13px",
                    color: activeTab === tab ? "#FAFAFA" : "#71717A",
                    background: "none",
                    border: "none",
                    borderBottom: activeTab === tab ? "2px solid #6366F1" : "2px solid transparent",
                    cursor: "pointer",
                    padding: "0 16px 10px",
                    marginBottom: "-1px",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab) e.currentTarget.style.color = "#FAFAFA";
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab) e.currentTarget.style.color = "#71717A";
                  }}
                >
                  {tab}&nbsp;&nbsp;
                  <span style={{ color: "#3F3F46" }}>{tabCounts[tab]}</span>
                </button>
              ))}
            </div>

            {/* Post list */}
            <div
              style={{
                backgroundColor: "#111113",
                border: "1px solid #27272A",
                borderTop: "none",
                borderRadius: "0 0 8px 8px",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.15 }}
                >
                  {filteredPosts.length === 0 ? (
                    <div
                      style={{
                        padding: "48px 24px",
                        textAlign: "center",
                        fontSize: "13px",
                        color: "#71717A",
                      }}
                    >
                      No posts in this category
                    </div>
                  ) : (
                    filteredPosts.map((post, index) => (
                      <PostCard key={post.id} post={post} index={index} />
                    ))
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
