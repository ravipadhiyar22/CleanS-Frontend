import { Link, useLocation } from "wouter";
import { Home, List, AlertTriangle, CheckCircle, Settings, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", icon: Home, href: "/dashboard" },
  { label: "All Posts", icon: List, href: "/dashboard?tab=all" },
  { label: "Red Flags", icon: AlertTriangle, href: "/dashboard?tab=red", badge: "12" },
  { label: "Saved", icon: CheckCircle, href: "/dashboard?tab=green" },
  { label: "Settings", icon: Settings, href: "/dashboard?tab=settings" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 min-h-screen bg-background border-r border-border flex flex-col shrink-0">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-foreground">CleanSlate</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-lg font-bold text-primary">AI</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === "/dashboard" && item.href === "/dashboard";
          return (
            <Link key={item.label} href={item.href}>
              <div
                className={cn(
                  "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors group",
                  isActive
                    ? "text-foreground bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-r-full"
                  />
                )}
                <Icon size={16} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-auto text-xs bg-destructive/20 text-destructive px-1.5 py-0.5 rounded-full font-semibold">
                    {item.badge}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">u/john_doe</p>
            <p className="text-xs text-muted-foreground">Free plan</p>
          </div>
          <button
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="btn-signout"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}
