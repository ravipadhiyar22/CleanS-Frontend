import { motion } from "framer-motion";
import { useLocation } from "wouter";
import type { Post } from "@/data/dummyPosts";

interface PostCardProps {
  post: Post;
  index: number;
}

function riskColor(level: Post["riskLevel"]) {
  if (level === "red") return "#EF4444";
  if (level === "yellow") return "#F59E0B";
  return "#22C55E";
}

function categoryLabel(cat: string) {
  return cat.replace(/_/g, " ");
}

export function PostCard({ post, index }: PostCardProps) {
  const [, setLocation] = useLocation();
  const color = riskColor(post.riskLevel);

  const actionLabel = post.suggestedAction === "delete"
    ? "Delete"
    : post.suggestedAction === "rewrite"
    ? "Review"
    : "Keep";

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.2, ease: "easeOut" }}
      onClick={() => setLocation(`/post/${post.id}`)}
      data-testid={`post-card-${post.id}`}
      style={{
        display: "flex",
        alignItems: "stretch",
        borderBottom: "1px solid #1C1C1F",
        cursor: "pointer",
        transition: "background-color 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#111113")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
    >
      {/* Left risk accent */}
      <div
        style={{
          width: "3px",
          flexShrink: 0,
          backgroundColor: color,
        }}
      />

      {/* Center dot + content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "flex-start",
          gap: "12px",
          padding: "14px 16px",
          minWidth: 0,
        }}
      >
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: color,
            flexShrink: 0,
            marginTop: "5px",
          }}
        />

        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Top meta */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "4px",
            }}
          >
            <span style={{ fontSize: "12px", color: "#71717A" }}>{post.subreddit}</span>
            <span style={{ fontSize: "12px", color: "#3F3F46" }}>{post.date}</span>
          </div>

          {/* Main content */}
          <p
            style={{
              fontSize: "14px",
              color: "#FAFAFA",
              lineHeight: 1.5,
              marginBottom: "8px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {post.content}
          </p>

          {/* Category tags */}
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
                {categoryLabel(cat)}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right: score + action */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          justifyContent: "center",
          padding: "14px 16px",
          gap: "6px",
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: "20px", fontWeight: 500, color, lineHeight: 1 }}>
          {post.riskScore}
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); }}
          data-testid={`btn-action-${post.id}`}
          style={{
            fontSize: "11px",
            color,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            fontWeight: 500,
          }}
        >
          {actionLabel}
        </button>
      </div>
    </motion.div>
  );
}
