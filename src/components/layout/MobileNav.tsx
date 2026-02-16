"use client";

import Link from "next/link";
import { X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export function MobileNav({ open, onClose, links }: MobileNavProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/40 transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 z-50 h-full w-72 bg-white shadow-xl",
          "transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-sky" />
            <span className="font-heading text-xl font-bold text-text">Mirakan</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-text-light hover:text-text rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="p-4">
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-text hover:bg-sky-light/40 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray">
          <Link
            href="/cart"
            onClick={onClose}
            className="block w-full rounded-xl bg-yellow py-3 text-center font-heading font-bold text-text hover:bg-yellow-dark transition-colors"
          >
            View Cart
          </Link>
        </div>
      </div>
    </>
  );
}
