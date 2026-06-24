import { motion } from "framer-motion";
import { Trash2, Edit3, Check } from "lucide-react";
import { useLocation } from "wouter";
import { RiskBadge } from "./RiskBadge";
import type { Post } from "@/data/dummyPosts";

interface PostCardProps {
  post: Post;
  index: number;
}

export function PostCard({ post, index }: PostCardProps) {
  const [, setLocation] = useLocation();

  const categoryLabel = (cat: string) =>
    cat.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

  const handleAction = (e: React.MouseEvent, action: string) => {
    e.stopPropagation();
    console.log(`Action: ${action} on post ${post.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
      onClick={() => setLocation(`/post/${post.id}`)}
      className="bg-card border border-border rounded-xl p-5 cursor-pointer hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-3"
      data-testid={`post-card-${post.id}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`text-2xl font-bold ${
              post.riskLevel === "red"
                ? "text-destructive"
                : post.riskLevel === "yellow"
                ? "text-yellow-500"
                : "text-emerald-500"
            }`}
          >
            {post.riskScore}
          </span>
          <span className="text-xs text-muted-foreground font-medium">/ 100</span>
          <span className="text-xs text-muted-foreground border border-border rounded px-2 py-0.5 capitalize">
            {post.type}
          </span>
        </div>
        <RiskBadge level={post.riskLevel} />
      </div>

      <div>
        <p className="text-xs text-primary font-medium mb-1">{post.subreddit}</p>
        <p className="text-sm text-foreground/90 line-clamp-2 leading-relaxed">{post.content}</p>
      </div>

      <p className="text-xs text-muted-foreground">{post.date}</p>

      <div className="flex flex-wrap gap-1.5">
        {post.categories.map((cat) => (
          <span
            key={cat}
            className={`text-xs px-2 py-0.5 rounded-full border ${
              cat === "safe"
                ? "border-emerald-500/30 text-emerald-500 bg-emerald-500/10"
                : "border-border text-muted-foreground bg-muted/30"
            }`}
          >
            {categoryLabel(cat)}
          </span>
        ))}
      </div>

      <p className="text-xs text-muted-foreground italic">{post.aiInsight}</p>

      <div className="flex gap-2 pt-1 border-t border-border">
        <button
          onClick={(e) => handleAction(e, "delete")}
          data-testid={`btn-delete-${post.id}`}
          className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded border border-destructive/40 text-destructive hover:bg-destructive/10 transition-colors"
        >
          <Trash2 size={12} />
          Delete
        </button>
        <button
          onClick={(e) => handleAction(e, "rewrite")}
          data-testid={`btn-rewrite-${post.id}`}
          className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded border border-yellow-500/40 text-yellow-500 hover:bg-yellow-500/10 transition-colors"
        >
          <Edit3 size={12} />
          Rewrite
        </button>
        <button
          onClick={(e) => handleAction(e, "keep")}
          data-testid={`btn-keep-${post.id}`}
          className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded border border-emerald-500/40 text-emerald-500 hover:bg-emerald-500/10 transition-colors"
        >
          <Check size={12} />
          Keep
        </button>
      </div>
    </motion.div>
  );
}
