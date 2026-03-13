"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, TrendingUp, Brain, BookOpen, FileText } from "lucide-react";

const navItems = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/finance", label: "Finance", icon: TrendingUp },
  { href: "/ml-causal", label: "ML Causal", icon: Brain },
  { href: "/glossaire", label: "Glossaire", icon: BookOpen },
  { href: "/sources", label: "Sources", icon: FileText },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm safe-bottom">
      <div className="mx-auto flex max-w-[640px] items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-[48px] min-w-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-3 py-1.5 transition-colors ${
                isActive
                  ? "text-[var(--accent-blue)]"
                  : "text-[var(--fg-dim)] active:text-[var(--fg-muted)]"
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
              <span className="text-[10px] font-medium leading-tight">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
