import { useLocation } from "wouter";
import { Home, List, AlertTriangle, CheckCircle, Settings, LogOut } from "lucide-react";

const navItems = [
  { label: "Overview", icon: Home, href: "/dashboard" },
  { label: "All Posts", icon: List, href: "/dashboard?tab=all" },
  { label: "Red Flags", icon: AlertTriangle, href: "/dashboard?tab=red", badge: "12" },
  { label: "Saved", icon: CheckCircle, href: "/dashboard?tab=green" },
  { label: "Settings", icon: Settings, href: "/dashboard?tab=settings" },
];

export function Sidebar() {
  const [location, setLocation] = useLocation();

  return (
    <aside
      style={{
        width: "220px",
        minHeight: "100vh",
        backgroundColor: "#09090B",
        borderRight: "1px solid #1C1C1F",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid #1C1C1F",
          display: "flex",
          alignItems: "center",
          gap: "1px",
          height: "48px",
        }}
      >
        <span style={{ fontSize: "14px", fontWeight: 500, color: "#FAFAFA" }}>CleanSlate</span>
        <span style={{ fontSize: "14px", fontWeight: 500, color: "#6366F1" }}>AI</span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, paddingTop: "8px" }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === "/dashboard" && item.href === "/dashboard";

          return (
            <div
              key={item.label}
              onClick={() => setLocation(item.href)}
              data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                height: "32px",
                padding: "0 12px 0 20px",
                fontSize: "13px",
                color: isActive ? "#FAFAFA" : "#71717A",
                backgroundColor: isActive ? "#111113" : "transparent",
                borderLeft: isActive ? "3px solid #6366F1" : "3px solid transparent",
                cursor: "pointer",
                transition: "background-color 0.15s, color 0.15s",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = "#111113";
                  e.currentTarget.style.color = "#FAFAFA";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "#71717A";
                }
              }}
            >
              <Icon size={16} strokeWidth={1.5} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 500,
                    backgroundColor: "#27272A",
                    color: "#EF4444",
                    padding: "1px 6px",
                    borderRadius: "4px",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom user row */}
      <div
        style={{
          borderTop: "1px solid #1C1C1F",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <div
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            backgroundColor: "#27272A",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "10px",
            color: "#71717A",
            fontWeight: 500,
            flexShrink: 0,
          }}
        >
          JD
        </div>
        <span style={{ fontSize: "13px", color: "#FAFAFA", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          u/john_doe
        </span>
        <button
          style={{ background: "none", border: "none", cursor: "pointer", color: "#3F3F46", padding: 0, display: "flex" }}
          data-testid="btn-signout"
          onMouseEnter={(e) => (e.currentTarget.style.color = "#71717A")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#3F3F46")}
        >
          <LogOut size={14} strokeWidth={1.5} />
        </button>
      </div>
    </aside>
  );
}
