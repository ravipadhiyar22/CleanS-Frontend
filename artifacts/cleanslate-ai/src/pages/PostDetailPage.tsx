import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import { Eye, EyeOff, Trash2, CheckCircle, Copy } from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";
import { RiskBadge } from "@/components/RiskBadge";
import { dummyPosts } from "@/data/dummyPosts";

function riskColor(level: string) {
  if (level === "red") return "#EF4444";
  if (level === "yellow") return "#F59E0B";
  return "#22C55E";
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
            ← Dashboard
          </button>
        </div>
      </div>
    );
  }

  const color = riskColor(post.riskLevel);

  const timeAgo = (() => {
    try {
      return formatDistanceToNow(parseISO(post.postedAt), { addSuffix: true });
    } catch {
      return post.date;
    }
  })();

  const copyRewrite = async () => {
    const text = post.rewriteSuggestion ?? post.suggestedRewrite ?? "";
    if (text) {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const rewrite = post.rewriteSuggestion ?? post.suggestedRewrite;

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
          ← Dashboard
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{ maxWidth: "960px", margin: "0 auto", padding: "32px" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "55fr 45fr",
            gap: "24px",
            alignItems: "start",
          }}
        >
          {/* LEFT: Post content + AI explanation */}
          <div>
            <p
              style={{
                fontSize: "11px",
                color: "#71717A",
                fontWeight: 500,
                marginBottom: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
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
                marginBottom: "20px",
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
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                <span style={{ fontSize: "12px", color: "#71717A" }}>{post.subreddit}</span>
                <span style={{ fontSize: "12px", color: "#3F3F46" }}>·</span>
                <span style={{ fontSize: "12px", color: "#71717A", textTransform: "capitalize" }}>{post.type}</span>
                <span style={{ fontSize: "12px", color: "#3F3F46" }}>·</span>
                <span style={{ fontSize: "12px", color: "#71717A" }}>{timeAgo}</span>
              </div>
            </div>

            {/* AI Explanation */}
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
              AI Explanation
            </p>
            <div
              style={{
                backgroundColor: "#111113",
                border: "1px solid #27272A",
                borderRadius: "8px",
                padding: "16px 20px",
                marginBottom: post.contextualNote ? "20px" : "0",
              }}
              data-testid="ai-explanation-card"
            >
              <p style={{ fontSize: "14px", color: "#A1A1AA", lineHeight: 1.7 }}>
                {post.whyRiskyForThisRole}
              </p>
            </div>

            {/* Contextual note */}
            {post.contextualNote && (
              <>
                <p
                  style={{
                    fontSize: "11px",
                    color: "#3F3F46",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginTop: "20px",
                    marginBottom: "8px",
                  }}
                >
                  Contextual note
                </p>
                <div
                  style={{
                    backgroundColor: "#111113",
                    borderLeft: "3px solid #27272A",
                    padding: "10px 14px",
                  }}
                  data-testid="contextual-note"
                >
                  <p style={{ fontSize: "13px", color: "#71717A", fontStyle: "italic", lineHeight: 1.6 }}>
                    {post.contextualNote}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* RIGHT: Risk score + actions */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

            {/* Score block */}
            <div
              style={{
                backgroundColor: "#111113",
                border: "1px solid #27272A",
                borderRadius: "8px",
                padding: "20px",
              }}
              data-testid="ai-analysis-card"
            >
              {/* Big score */}
              <div style={{ display: "flex", alignItems: "baseline", gap: "4px", marginBottom: "10px" }}>
                <span
                  style={{
                    fontSize: "64px",
                    fontWeight: 400,
                    color,
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {post.riskScore}
                </span>
                <span style={{ fontSize: "28px", color: "#3F3F46" }}>/100</span>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <RiskBadge level={post.riskLevel} size="md" />
              </div>

              {/* Would recruiter find it */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "20px",
                  borderTop: "1px solid #1C1C1F",
                  paddingTop: "16px",
                }}
                data-testid="recruiter-flag"
              >
                <Eye size={14} color={post.wouldRecruiterFind ? "#EF4444" : "#22C55E"} strokeWidth={1.5} />
                <span style={{ fontSize: "13px", color: "#71717A" }}>Would recruiter flag this?</span>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: post.wouldRecruiterFind ? "#EF4444" : "#22C55E",
                    marginLeft: "auto",
                  }}
                >
                  {post.wouldRecruiterFind ? "YES" : "NO"}
                </span>
              </div>

              {/* Risk categories */}
              <div style={{ marginBottom: "20px" }}>
                <p
                  style={{
                    fontSize: "11px",
                    color: "#3F3F46",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "8px",
                  }}
                >
                  Categories
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {post.riskCategories.map((cat) => (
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

              {/* Role-specific explanation */}
              <div>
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
                  Why this is risky for a Software Engineer
                </p>
                <p style={{ fontSize: "14px", color: "#A1A1AA", lineHeight: 1.7 }}>
                  {post.whyRiskyForThisRole}
                </p>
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
                <motion.button
                  whileHover={{ scale: 1.01 }}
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
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(239,68,68,0.18)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(239,68,68,0.1)")}
                >
                  <Trash2 size={15} strokeWidth={1.5} />
                  Delete this post
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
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
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(245,158,11,0.18)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(245,158,11,0.1)")}
                >
                  <EyeOff size={15} strokeWidth={1.5} />
                  Hide from profile
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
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
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(34,197,94,0.18)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(34,197,94,0.1)")}
                >
                  <CheckCircle size={15} strokeWidth={1.5} />
                  Mark as safe
                </motion.button>
              </div>
            </div>

            {/* AI Rewrite */}
            {rewrite && (
              <div
                style={{
                  backgroundColor: "#111113",
                  border: "1px solid #27272A",
                  borderRadius: "8px",
                  padding: "20px",
                }}
                data-testid="ai-rewrite-card"
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "12px",
                  }}
                >
                  <span style={{ fontSize: "12px", color: "#22C55E", fontWeight: 500 }}>
                    AI Suggested Rewrite
                  </span>
                  <button
                    onClick={copyRewrite}
                    data-testid="btn-copy-rewrite"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "12px",
                      color: copied ? "#22C55E" : "#71717A",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                      transition: "color 0.2s",
                    }}
                  >
                    <Copy size={12} strokeWidth={1.5} />
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
                <p style={{ fontSize: "14px", color: "#A1A1AA", fontStyle: "italic", lineHeight: 1.7 }}>
                  {rewrite}
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
