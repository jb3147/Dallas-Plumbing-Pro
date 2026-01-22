import { Phone, MapPin, Clock, Menu, X, Facebook, Instagram, Twitter } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Areas Served", href: "/areas" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Emergency Banner */}
      <div className="bg-primary-foreground border-b border-border py-2 text-xs md:text-sm font-medium text-center md:text-right px-4 md:px-8 text-primary flex justify-between items-center">
        <span className="hidden md:inline-flex items-center gap-2">
          <Clock className="h-4 w-4 text-accent" />
          <span>24/7 Emergency Service Available</span>
        </span>
        <div className="flex items-center gap-4 justify-center w-full md:w-auto">
          <a href="tel:877-409-6169" className="flex items-center gap-2 hover:text-accent transition-colors">
            <Phone className="h-4 w-4 fill-current" />
            <span className="font-bold">(877) 409-6169</span>
          </a>
          <span className="hidden sm:inline text-muted-foreground">|</span>
          <span className="hidden sm:inline">Serving Dallas & Surrounding Areas</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container flex h-20 items-center justify-between px-4 md:px-8">
          <Link href="/">
            <a className="flex items-center gap-2 group">
              <div className="bg-primary text-white p-2 rounded-lg group-hover:bg-primary/90 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-heading font-black leading-none text-primary tracking-tight">
                  DALLAS
                </span>
                <span className="text-sm font-semibold tracking-wide text-foreground/80">
                  PLUMBING PROS
                </span>
              </div>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className={cn(
                    "text-sm font-semibold transition-colors hover:text-primary uppercase tracking-wide",
                    location === item.href
                      ? "text-primary border-b-2 border-accent"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </a>
              </Link>
            ))}
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold shadow-lg hover:shadow-xl transition-all animate-pulse-slow">
              <Phone className="mr-2 h-4 w-4" />
              EMERGENCY HELP
            </Button>
          </nav>

          {/* Mobile Nav */}
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <a
                      className={cn(
                        "text-lg font-medium py-2 border-b border-border/50",
                        location === item.href ? "text-primary" : "text-foreground"
                      )}
                      onClick={() => setIsMobileOpen(false)}
                    >
                      {item.label}
                    </a>
                  </Link>
                ))}
                <a href="tel:877-409-6169">
                  <Button className="mt-4 bg-accent hover:bg-accent/90 w-full" size="lg">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now: (877) 409-6169
                  </Button>
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-primary text-primary-foreground pt-16 pb-8">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                 <div className="bg-white/10 p-2 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <span className="text-xl font-heading font-black">DALLAS PLUMBING PROS</span>
              </div>
              <p className="text-primary-foreground/80 leading-relaxed mb-6">
                Your trusted local plumbing experts serving the entire Dallas-Fort Worth metroplex. Available 24/7 for all your residential and commercial needs.
              </p>
              <div className="flex gap-4">
                <Button variant="ghost" size="icon" className="hover:bg-white/10 hover:text-white text-white/70">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:bg-white/10 hover:text-white text-white/70">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:bg-white/10 hover:text-white text-white/70">
                  <Twitter className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 font-heading">Quick Links</h3>
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <a className="text-primary-foreground/70 hover:text-accent transition-colors">
                        {item.label}
                      </a>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/privacy">
                    <a className="text-primary-foreground/70 hover:text-accent transition-colors">Privacy Policy</a>
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 font-heading">Services</h3>
              <ul className="space-y-3 text-primary-foreground/70">
                <li className="hover:text-white transition-colors cursor-pointer">Emergency Plumbing</li>
                <li className="hover:text-white transition-colors cursor-pointer">Drain Cleaning</li>
                <li className="hover:text-white transition-colors cursor-pointer">Water Heater Repair</li>
                <li className="hover:text-white transition-colors cursor-pointer">Leak Detection</li>
                <li className="hover:text-white transition-colors cursor-pointer">Sewer Line Services</li>
                <li className="hover:text-white transition-colors cursor-pointer">Commercial Plumbing</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 font-heading">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-accent shrink-0 mt-1" />
                  <span className="text-primary-foreground/80">
                    1234 Commerce St, Suite 100<br />Dallas, TX 75201
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-accent shrink-0" />
                  <a href="tel:877-409-6169" className="text-lg font-bold hover:text-white transition-colors">
                    (877) 409-6169
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-accent shrink-0 mt-1" />
                  <span className="text-primary-foreground/80">
                    <strong>24/7 Emergency Service</strong><br />
                    Office: M-F 8am - 6pm
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/60">
            &copy; {new Date().getFullYear()} Dallas Plumbing Pros. All rights reserved. Licensed & Insured. M-12345.
          </div>
        </div>
      </footer>
    </div>
  );
}
