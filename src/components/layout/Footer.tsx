import Link from "next/link";
import { Sparkles, Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui";

export function Footer() {
  return (
    <footer className="bg-sky-dark text-white">
      <Container>
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-yellow" />
              <span className="font-heading text-2xl font-bold">Mirakan</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Premium kids costume &amp; clothing rentals. Dress up your little ones
              for every occasion without the hefty price tag.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "/browse", label: "Browse Costumes" },
                { href: "/size-guide", label: "Size Guide" },
                { href: "/cart", label: "My Cart" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-white/80">
                <Phone className="h-4 w-4 shrink-0" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-sm text-white/80">
                <Mail className="h-4 w-4 shrink-0" />
                hello@mirakan.in
              </li>
              <li className="flex items-start gap-2 text-sm text-white/80">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                Coimbatore, Tamil Nadu, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 py-6 text-center">
          <p className="text-sm text-white/60">
            &copy; {new Date().getFullYear()} Mirakan. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
