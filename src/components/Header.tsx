"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, X, Sun, Moon, Search, Bell, Bookmark, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/calendar", label: "Exam Calendar" },
  { href: "/results", label: "Results" },
  { href: "/admit-card", label: "Admit Card" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-header text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Briefcase className="w-5 h-5 text-[#FF6B35]" />
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold text-white leading-tight">
                Sarkari<span className="text-[#FF6B35]">Track</span>
              </span>
              <span className="text-[10px] text-[#8892B0] -mt-0.5 hidden sm:block">
                India&apos;s Fastest
              </span>
            </div>
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8892B0]" />
              <input
                type="text"
                placeholder="Search jobs, departments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#112240]/60 border border-[#233554] rounded-full text-sm text-[#F8F9FA] placeholder-[#8892B0] focus:outline-none focus:border-[#FF6B35] transition-colors"
              />
            </div>
          </form>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 mr-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors",
                  pathname === link.href
                    ? "text-[#FF6B35] bg-white/10"
                    : "text-[#8892B0] hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/search"
              className="flex items-center gap-1.5 text-[#FF6B35] text-xs font-medium hover:text-[#FF9F1C] transition-colors"
            >
              <Bell className="w-3.5 h-3.5" />
              Alerts
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 text-[#8892B0] hover:text-white transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile buttons */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-3 text-[#8892B0] hover:text-white"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={toggleTheme}
              className="p-3 text-[#8892B0] hover:text-white"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-3 text-[#8892B0] hover:text-white"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {searchOpen && (
          <form onSubmit={handleSearch} className="md:hidden pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8892B0]" />
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full pl-10 pr-4 py-2 bg-[#112240]/60 border border-[#233554] rounded-full text-sm text-[#F8F9FA] placeholder-[#8892B0] focus:outline-none focus:border-[#FF6B35]"
              />
            </div>
          </form>
        )}

        {/* Mobile Menu */}
        {mobileOpen && (
          <nav className="md:hidden pb-4 border-t border-[#233554]/50 pt-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block py-3 px-3 text-sm rounded-md transition-colors",
                  pathname === link.href
                    ? "text-[#FF6B35] bg-white/10"
                    : "text-[#8892B0] hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/search"
              onClick={() => setMobileOpen(false)}
              className="block py-3 px-3 text-sm text-[#FF6B35] hover:text-[#FF9F1C] transition-colors"
            >
              Search Jobs
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
