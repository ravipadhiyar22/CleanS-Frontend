import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import { Eye, Trash2, CheckCircle, Copy } from "lucide-react";
import { dummyPosts } from "@/data/dummyPosts";

function riskColor(level: string) {
  if (level === "red") return "#EF4444";
  if (level === "yellow") return "#F59E0B";
  return "#22C55E";
}

function riskLabel(level: string) {
  if (level === "red") return "HIGH RISK";
  if (level === "yellow") return "REVIEW";
  return "SAFE";
}

export default function PostDetailPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const [copied, setCopied] = useState(false);

  const post = dummyPosts.find((p) => p.id === params.id);

  if (!post) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#09090B",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#71717A", marginBottom: "16px", fontSize: "14px" }}>Post not found.</p>
          <button
            onClick={() => setLocation("/dashboard")}
            style={{ color: "#6366F1", background: "none", border: "none", cursor: "pointer", fontSize: "13px" }}
          >
            Back to Overview
          </button>
        </div>
      </div>
    );
  }

  const color = riskColor(post.riskLevel);

  const copyRewrite = async () => {
    if (post.suggestedRewrite) {
      await navigator.clipboard.writeText(post.suggestedRewrite);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#09090B", color: "#FAFAFA" }}>
      {/* Top bar */}
      <div
        style={{
          height: "48px",
          borderBottom: "1px solid #1C1C1F",
          display: "flex",
          alignItems: "center",
          padding: "0 32px",
        }}
      >
        <button
          onClick={() => setLocation("/dashboard")}
          data-testid="btn-back"
          style={{
            fontSize: "13px",
            color: "#71717A",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#FAFAFA")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#71717A")}
        >
          ← Overview
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{ maxWidth: "960px", margin: "0 auto", padding: "32px 32px" }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "55fr 45fr", gap: "24px", alignItems: "start" }}>

          {/* LEFT: Post content */}
          <div>
            <p
              style={{
                fontSize: "11px",
                color: "#71717A",
                fontWeight: 500,
                marginBottom: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Original post
            </p>

            <div
              style={{
                backgroundColor: "#111113",
                border: "1px solid #27272A",
                borderLeft: `3px solid ${color}`,
                borderRadius: "0 8px 8px 0",
                padding: "20px",
              }}
              data-testid="post-content-card"
            >
              <p style={{ fontSize: "15px", color: "#FAFAFA", lineHeight: 1.7, marginBottom: "20px" }}>
                {post.content}
              </p>

              <div
                style={{
                  borderTop: "1px solid #1C1C1F",
                  paddingTop: "12px",
                  display: "flex",
                  gap: "16px",
                  flexWrap: "wrap",
                }}
              >
                <span style={{ fontSize: "12px", color: "#71717A" }}>Reddit</span>
                <span style={{ fontSize: "12px", color: "#71717A" }}>·</span>
                <span style={{ fontSize: "12px", color: "#71717A" }}>{post.subreddit}</span>
                <span style={{ fontSize: "12px", color: "#71717A" }}>·</span>
                <span style={{ fontSize: "12px", color: "#71717A" }}>{post.date}</span>
                <span style={{ fontSize: "12px", color: "#71717A" }}>·</span>
                <span style={{ fontSize: "12px", color: "#71717A", textTransform: "capitalize" }}>{post.type}</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Analysis */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

            {/* Risk score */}
            <div
              style={{
                backgroundColor: "#111113",
                border: "1px solid #27272A",
                borderRadius: "8px",
                padding: "20px",
              }}
              data-testid="ai-analysis-card"
            >
              <div style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "4px", marginBottom: "8px" }}>
                  <span
                    style={{
                      fontSize: "56px",
                      fontWeight: 400,
                      color,
                      lineHeight: 1,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {post.riskScore}
                  </span>
                  <span style={{ fontSize: "24px", color: "#3F3F46" }}>/100</span>
                </div>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color,
                    backgroundColor: color + "26",
                    padding: "4px 8px",
                    borderRadius: "4px",
                  }}
                  data-testid="risk-level-badge"
                >
                  {riskLabel(post.riskLevel)}
                </span>
              </div>

              <p
                style={{
                  fontSize: "11px",
                  color: "#71717A",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: "8px",
                  fontWeight: 500,
                }}
              >
                Why this matters for a Lawyer
              </p>
              <p style={{ fontSize: "14px", color: "#FAFAFA", lineHeight: 1.7, marginBottom: "16px" }}>
                {post.aiExplanation}
              </p>

              {post.recruiterFlag && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    marginBottom: "16px",
                  }}
                  data-testid="recruiter-flag"
                >
                  <Eye size={14} color="#EF4444" strokeWidth={1.5} />
                  <span style={{ fontSize: "13px", color: "#EF4444" }}>Recruiter would flag this</span>
                </div>
              )}

              <div style={{ marginBottom: "16px" }}>
                <p style={{ fontSize: "11px", color: "#71717A", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px", fontWeight: 500 }}>
                  Categories
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {post.categories.map((cat) => (
                    <span
                      key={cat}
                      style={{
                        fontSize: "11px",
                        color: cat === "safe" ? "#22C55E" : color,
                        border: `1px solid ${cat === "safe" ? "rgba(34,197,94,0.3)" : color + "4D"}`,
                        padding: "2px 6px",
                        borderRadius: "4px",
                      }}
                    >
                      {cat.replace(/_/g, " ")}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contextual note */}
              <div
                style={{
                  backgroundColor: "#111113",
                  borderLeft: "3px solid #27272A",
                  padding: "10px 12px",
                }}
              >
                <span style={{ fontSize: "11px", color: "#71717A" }}>Contextual note: </span>
                <span style={{ fontSize: "13px", color: "#71717A" }}>{post.contextualNote}</span>
              </div>
            </div>

            {/* Actions */}
            <div
              style={{
                backgroundColor: "#111113",
                border: "1px solid #27272A",
                borderRadius: "8px",
                padding: "20px",
              }}
              data-testid="actions-card"
            >
              <p style={{ fontSize: "13px", color: "#FAFAFA", fontWeight: 500, marginBottom: "12px" }}>
                Recommended action
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <button
                  data-testid="btn-delete-post"
                  style={{
                    height: "40px",
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "0 16px",
                    backgroundColor: "rgba(239,68,68,0.1)",
                    border: "1px solid rgba(239,68,68,0.2)",
                    borderRadius: "6px",
                    color: "#EF4444",
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(239,68,68,0.15)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(239,68,68,0.1)")}
                >
                  <Trash2 size={15} strokeWidth={1.5} />
                  Delete this post
                </button>

                <button
                  data-testid="btn-hide-post"
                  style={{
                    height: "40px",
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "0 16px",
                    backgroundColor: "rgba(245,158,11,0.1)",
                    border: "1px solid rgba(245,158,11,0.2)",
                    borderRadius: "6px",
                    color: "#F59E0B",
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(245,158,11,0.15)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(245,158,11,0.1)")}
                >
                  <Eye size={15} strokeWidth={1.5} />
                  Hide from profile
                </button>

                <button
                  data-testid="btn-mark-safe"
                  style={{
                    height: "40px",
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "0 16px",
                    backgroundColor: "rgba(34,197,94,0.1)",
                    border: "1px solid rgba(34,197,94,0.2)",
                    borderRadius: "6px",
                    color: "#22C55E",
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(34,197,94,0.15)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(34,197,94,0.1)")}
                >
                  <CheckCircle size={15} strokeWidth={1.5} />
                  Keep as is
                </button>
              </div>
            </div>

            {/* AI Rewrite */}
            {post.suggestedAction === "rewrite" && post.suggestedRewrite && (
              <div
                style={{
                  backgroundColor: "#111113",
                  border: "1px solid #27272A",
                  borderRadius: "8px",
                  padding: "20px",
                }}
                data-testid="ai-rewrite-card"
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                  <span style={{ fontSize: "12px", color: "#22C55E", fontWeight: 500 }}>
                    AI suggested rewrite
                  </span>
                  <button
                    onClick={copyRewrite}
                    data-testid="btn-copy-rewrite"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "12px",
                      color: "#71717A",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#FAFAFA")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#71717A")}
                  >
                    <Copy size={12} strokeWidth={1.5} />
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <p style={{ fontSize: "14px", color: "#FAFAFA", fontStyle: "italic", lineHeight: 1.7 }}>
                  {post.suggestedRewrite}
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
