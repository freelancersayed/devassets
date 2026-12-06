"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuMenu, LuX } from "react-icons/lu";
import { useSession, signOut } from "@/lib/auth-client";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const centerNavItems: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "tools", label: "Tools", href: "/tools" },
  { id: "prompts", label: "Prompts", href: "/prompts" },
  { id: "guides", label: "Learning Guides", href: "/guides" },
];

const mobileNavItems: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "tools", label: "Tools", href: "/tools" },
  { id: "prompts", label: "Prompts", href: "/prompts" },
  { id: "guides", label: "Learning Guides", href: "/guides" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [activeItem, setActiveItem] = useState<string>("home");
  const pathname = usePathname();
  const { data: session } = useSession();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname === "/about") {
      setActiveItem("about");
      return;
    }
    if (pathname === "/contact") {
      setActiveItem("contact");
      return;
    }
    if (pathname?.startsWith("/prompts")) {
      setActiveItem("prompts");
      return;
    }
    if (pathname?.startsWith("/tools")) {
      setActiveItem("tools");
      return;
    }
    if (pathname?.startsWith("/guides")) {
      setActiveItem("guides");
      return;
    }

    if (pathname === "/") {
      setActiveItem("home");
    } else {
      setActiveItem("");
    }
  }, [pathname]);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          window.location.href = "/";
        },
      },
    });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    setIsOpen(false);

    if (item.id === "home" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveItem("home");
      return;
    }

    setActiveItem(item.id);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#09090B]/90 border-b border-[#27272A] transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between relative">
        {/* COLUMN 1: BRAND LOGO */}
        <div className="flex items-center shrink-0">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, centerNavItems[0])}
            aria-label="DevAssets Homepage"
            className="flex items-center gap-2.5 group"
          >
            {/* Terminal prompt symbol in Emerald #10B981 */}
            <div className="w-7 h-7 rounded-lg bg-[#18181B] border border-[#27272A] text-[#10B981] flex items-center justify-center transition-colors group-hover:border-[#10B981]/50">
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="4 17 10 11 4 5" />
                <line x1="12" y1="19" x2="20" y2="19" />
              </svg>
            </div>
            <span className="text-base font-semibold tracking-[-0.02em] text-[#FAFAFA]">
              DevAssets
            </span>
          </Link>
        </div>

        {/* COLUMN 2: CENTER 4-ITEM PILL BAR */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 bg-[#18181B]/80 border border-[#27272A] rounded-full px-2 py-1 backdrop-blur-md"
        >
          {centerNavItems.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                  isActive
                    ? "bg-[#27272A] text-[#FAFAFA] font-semibold"
                    : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* COLUMN 3: AUTH ACTIONS */}
        <div className="flex items-center gap-3 shrink-0">

          {session?.user ? (
            <div className="hidden md:flex items-center gap-2.5">
              <Link
                href={
                  (session.user as { role?: string }).role === "admin"
                    ? "/dashboard/admin"
                    : "/dashboard"
                }
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#18181B] hover:bg-[#27272A] border border-[#27272A] text-xs font-medium text-[#FAFAFA] transition-colors"
              >
                {session.user.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || "User"}
                    className="w-5 h-5 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-5 h-5 rounded-full bg-[#10B981] text-[#09090B] flex items-center justify-center text-[10px] font-bold uppercase">
                    {(session.user.name || session.user.email || "U")[0]}
                  </div>
                )}
                <span className="max-w-[100px] truncate">
                  {session.user.name || "Dashboard"}
                </span>
              </Link>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="text-xs font-medium text-[#A1A1AA] hover:text-rose-400 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSigningOut ? "Signing out..." : "Sign Out"}
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/login"
                className="text-[#A1A1AA] hover:text-[#FAFAFA] text-sm font-medium px-3 py-1.5 rounded-lg transition-colors"
              >
                Log in
              </Link>

              <Link
                href="/register"
                className="bg-[#10B981] hover:bg-[#34D399] active:scale-[0.98] text-[#09090B] text-sm font-semibold px-5 py-2 rounded-full shadow-sm hover:shadow-emerald-glow transition-all flex items-center gap-1.5"
              >
                <span>Register</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="flex md:hidden p-2 rounded-lg text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#18181B] border border-[#27272A] transition-colors cursor-pointer"
          >
            {isOpen ? (
              <LuX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <LuMenu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {isOpen && (
        <div className="md:hidden border-t border-[#27272A] bg-[#09090B]/95 backdrop-blur-xl px-4 py-4 space-y-4 shadow-xl animate-fade-in">
          <div className="flex flex-col space-y-1">
            {mobileNavItems.map((item) => {
              const isActive = activeItem === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#27272A] text-[#FAFAFA] font-semibold"
                      : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#27272A] flex flex-col gap-2">
            {session?.user ? (
              <>
                <Link
                  href={
                    (session.user as { role?: string }).role === "admin"
                      ? "/dashboard/admin"
                      : "/dashboard"
                  }
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-sm font-medium text-[#09090B] bg-[#10B981] hover:bg-[#34D399] transition-colors"
                >
                  {(session.user as { role?: string }).role === "admin"
                    ? "Admin Dashboard"
                    : "Dashboard"}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    handleSignOut();
                  }}
                  disabled={isSigningOut}
                  className="w-full text-center py-2 rounded-lg text-sm font-medium text-rose-400 hover:bg-rose-950/20 transition-colors cursor-pointer"
                >
                  {isSigningOut ? "Signing out..." : "Sign Out"}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center py-2.5 rounded-xl text-sm font-medium text-[#FAFAFA] bg-[#18181B] border border-[#27272A] transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-[#10B981] hover:bg-[#34D399] text-[#09090B] text-sm font-semibold rounded-full shadow-sm hover:shadow-emerald-glow transition-all"
                >
                  <span>Register</span>
                  <span>&rarr;</span>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
