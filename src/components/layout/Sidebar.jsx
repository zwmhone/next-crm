"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { key: "home", label: "Home", icon: "🏠", href: "/" },
  { key: "contacts", label: "Contacts List", icon: "👤", href: "/contacts" },
  { key: "companies", label: "Companies List", icon: "🏢", href: "/companies" },
  {
    key: "opps",
    label: "Opportunity List",
    icon: "📄",
    href: "/opportunities",
  },
  { key: "stages", label: "Opportunity Stages", icon: "📊", href: "/stages" },
  { key: "pipeline", label: "Pipeline Summary", icon: "📈", href: "/pipeline" },
  { key: "import", label: "CSV Import", icon: "⬆️", href: "/csvImport" },
  { key: "search", label: "Global Search", icon: "🔎", href: "/search" },
];

export default function Sidebar({ open, onToggle }) {
  const pathname = usePathname();

  return (
    <aside className={`sidebar ${open ? "open" : "closed"}`}>
      <div className="sidebarTop">
        <button className="sidebarToggle" onClick={onToggle}>
          {open ? "⟨" : "⟩"}
        </button>
      </div>

      <nav className="sidebarNav">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.key}
              href={item.href}
              className={`navRow ${active ? "active" : ""}`}
            >
              <span className="navIcon">{item.icon}</span>
              {open && <span className="navText">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
