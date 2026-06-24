import { useParams, useLocation } from "wouter";
import { ArrowLeft, ExternalLink, Trash2, Eye, CheckCircle, Copy } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { dummyPosts } from "@/data/dummyPosts";
import { RiskBadge } from "@/components/RiskBadge";

export default function PostDetailPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const [copied, setCopied] = useState(false);

  const post = dummyPosts.find((p) => p.id === params.id);

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Post not found.</p>
          <button
            onClick={() => setLocation("/dashboard")}
            className="text-primary hover:underline text-sm"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const scoreColor =
    post.riskScore >= 70
      ? "text-destructive"
      : post.riskScore >= 40
      ? "text-yellow-500"
      : "text-emerald-500";

  const copyRewrite = async () => {
    if (post.suggestedRewrite) {
      await navigator.clipboard.writeText(post.suggestedRewrite);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const categoryLabel = (cat: string) =>
    cat.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <div className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center gap-4">
          <button
            onClick={() => setLocation("/dashboard")}
            data-testid="btn-back"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </button>
          <span className="text-border">|</span>
          <span className="text-xs text-muted-foreground">{post.subreddit} · {post.date}</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left: Post content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-xl p-6"
            data-testid="post-content-card"
          >
            <h2 className="text-sm font-semibold text-foreground mb-4">Original Post</h2>

            <p className="text-foreground/90 leading-relaxed mb-6">{post.content}</p>

            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Platform</span>
                <span className="text-foreground font-medium">Reddit</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Subreddit</span>
                <span className="text-primary font-medium">{post.subreddit}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Date</span>
                <span className="text-foreground font-medium">{post.date}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Type</span>
                <span className="text-foreground font-medium capitalize">{post.type}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Original URL</span>
                <a
                  href="#"
                  data-testid="link-original-post"
                  className="text-primary hover:underline flex items-center gap-1"
                >
                  View on Reddit
                  <ExternalLink size={10} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: AI Analysis */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            {/* Risk score card */}
            <div className="bg-card border border-border rounded-xl p-6" data-testid="ai-analysis-card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className={`text-5xl font-extrabold ${scoreColor}`}>{post.riskScore}</span>
                  <span className="text-muted-foreground text-lg"> / 100</span>
                </div>
                <RiskBadge level={post.riskLevel} />
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Why this is risky for a Lawyer
                  </p>
                  <p className="text-sm text-foreground/80 leading-relaxed">{post.aiExplanation}</p>
                </div>

                <div className="flex items-center gap-2">
                  <p className="text-xs font-medium text-muted-foreground">Would a recruiter flag this?</p>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded ${
                      post.recruiterFlag
                        ? "bg-destructive/15 text-destructive"
                        : "bg-emerald-500/15 text-emerald-500"
                    }`}
                    data-testid="recruiter-flag"
                  >
                    {post.recruiterFlag ? "YES" : "NO"}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Risk Categories
                  </p>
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
                </div>

                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    Contextual Note
                  </p>
                  <p className="text-xs text-muted-foreground italic leading-relaxed">{post.contextualNote}</p>
                </div>
              </div>
            </div>

            {/* Actions card */}
            <div className="bg-card border border-border rounded-xl p-6" data-testid="actions-card">
              <h3 className="text-sm font-semibold text-foreground mb-4">Take Action</h3>
              <div className="space-y-2">
                <button
                  data-testid="btn-delete-post"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-destructive/40 text-destructive hover:bg-destructive/10 transition-colors text-sm font-medium"
                >
                  <Trash2 size={15} />
                  Delete this post
                </button>
                <button
                  data-testid="btn-hide-post"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-yellow-500/40 text-yellow-500 hover:bg-yellow-500/10 transition-colors text-sm font-medium"
                >
                  <Eye size={15} />
                  Hide from profile
                </button>
                <button
                  data-testid="btn-mark-safe"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-emerald-500/40 text-emerald-500 hover:bg-emerald-500/10 transition-colors text-sm font-medium"
                >
                  <CheckCircle size={15} />
                  Mark as Safe
                </button>
              </div>
            </div>

            {/* AI Rewrite */}
            {post.suggestedAction === "rewrite" && post.suggestedRewrite && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-6"
                data-testid="ai-rewrite-card"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-emerald-400">AI Suggested Rewrite</h3>
                  <button
                    onClick={copyRewrite}
                    data-testid="btn-copy-rewrite"
                    className="flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 transition-colors border border-emerald-500/30 rounded px-2 py-1"
                  >
                    <Copy size={11} />
                    {copied ? "Copied!" : "Copy Rewrite"}
                  </button>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">{post.suggestedRewrite}</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
