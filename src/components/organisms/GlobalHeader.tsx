"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/atoms/Container";
import { Button } from "@/components/atoms/Button";
import { Logo } from "@/components/atoms/Logo";
import { List, X, CaretDown } from "@phosphor-icons/react/dist/ssr";
import { clsx } from "clsx";

export function GlobalHeader() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { label: "Personal", href: "#personal", hasDropdown: true },
        { label: "Business", href: "#business", hasDropdown: true },
        { label: "Why Fynovo", href: "#why-us" },
    ];

    return (
        <>
            <header
                className={clsx(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                    isScrolled
                        ? "bg-brand-midnight/80 backdrop-blur-xl border-white/5 py-3"
                        : "bg-transparent border-transparent py-5"
                )}
            >
                <Container>
                    <nav className="flex items-center justify-between">
                        {/* Brand */}
                        <Link href="/" className="z-50">
                            <Logo />
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <div key={link.label} className="group relative">
                                    <Link
                                        href={link.href}
                                        className="flex items-center gap-1 text-brand-slate hover:text-white font-medium transition-colors"
                                    >
                                        {link.label}
                                        {link.hasDropdown && (
                                            <CaretDown className="w-3 h-3 group-hover:rotate-180 transition-transform" />
                                        )}
                                    </Link>
                                    {/* Dropdown Placeholder */}
                                    {link.hasDropdown && (
                                        <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                                            <div className="w-48 p-2 rounded-xl bg-brand-surface border border-white/10 shadow-2xl backdrop-blur-sm">
                                                <div className="flex flex-col gap-1">
                                                    <Link href="#" className="block px-4 py-2 hover:bg-white/5 rounded-lg text-sm text-brand-slate hover:text-white">
                                                        Personal
                                                    </Link>
                                                    <Link href="#" className="block px-4 py-2 hover:bg-white/5 rounded-lg text-sm text-brand-slate hover:text-white">
                                                        Business
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Desktop Actions */}
                        <div className="hidden md:flex items-center gap-4">
                            <Button variant="ghost" size="sm">
                                Log In
                            </Button>
                            <Button variant="primary" size="sm">
                                Get Started
                            </Button>
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            className="md:hidden z-50 text-white p-2"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle Menu"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <List className="w-6 h-6" />
                            )}
                        </button>
                    </nav>
                </Container>
            </header>

            {/* Mobile Drawer */}
            <div
                className={clsx(
                    "fixed inset-0 z-40 bg-brand-midnight transition-transform duration-300 md:hidden pt-24 px-6",
                    mobileMenuOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <div className="flex flex-col gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-2xl font-medium text-white border-b border-white/5 pb-4"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="flex flex-col gap-4 mt-8">
                        <Button fullWidth variant="primary" onClick={() => setMobileMenuOpen(false)}>
                            Get Started
                        </Button>
                        <Button fullWidth variant="ghost" onClick={() => setMobileMenuOpen(false)}>
                            Log In
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}
