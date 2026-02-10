"use client";

import { useState } from "react";
import { Container } from "@/components/atoms/Container";
import { Button } from "@/components/atoms/Button";
import { TrendUp, CreditCard, Receipt, Users, ShieldCheck, Wallet, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { clsx } from "clsx";

type ContextType = "personal" | "business";

export function FeatureTabs() {
    const [activeTab, setActiveTab] = useState<ContextType>("personal");

    const personalFeatures = [
        {
            title: "Smart Budgeting",
            desc: "Track every rupee regarding food, travel, or bills. Auto-categorized for peace of mind.",
            icon: Wallet,
        },
        {
            title: "Instant Investments",
            desc: "Grow your wealth with one-tap Mutual Fund and Gold investments. Zero commission.",
            icon: TrendUp,
        },
        {
            title: "Family Vault",
            desc: "Shared secure spaces for family documents and insurance policies. Accessible everyday.",
            icon: ShieldCheck,
        },
    ];

    const businessFeatures = [
        {
            title: "Automated Payroll",
            desc: "Salary payouts in seconds. Auto-compliance with PF, PT, and TDS filings.",
            icon: Users,
        },
        {
            title: "Vendor Payments",
            desc: "Pay invoices via UPI, NEFT, or IMPS directly from your dashboard. Bulk uploads supported.",
            icon: Receipt,
        },
        {
            title: "Corporate Cards",
            desc: "Issue limitless physical & virtual cards for your team. Control spend limits in real-time.",
            icon: CreditCard,
        },
    ];

    return (
        <section id="features" className="py-24 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-brand-teal/5 blur-[100px] rounded-full pointer-events-none" />

            <Container>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        One Platform. <span className="text-brand-teal">Two Worlds.</span>
                    </h2>
                    <p className="text-lg text-brand-slate">
                        Whether you are managing a household budget or a company balance sheet, Fynovo adapts to your scale.
                    </p>
                </div>

                {/* Custom Tab Switcher */}
                <div className="flex justify-center mb-16">
                    <div className="inline-flex p-1 bg-brand-surface rounded-full border border-white/5 relative">
                        {/* Sliding Background */}
                        <div
                            className={clsx(
                                "absolute top-1 bottom-1 w-[calc(50%-4px)] bg-brand-teal/10 border border-brand-teal/50 rounded-full transition-all duration-300 ease-out",
                                activeTab === "personal" ? "left-1" : "left-[calc(50%+2px)]"
                            )}
                        />

                        <button
                            onClick={() => setActiveTab("personal")}
                            className={clsx(
                                "relative z-10 px-8 py-3 rounded-full text-sm font-semibold transition-colors duration-300 min-w-[140px]",
                                activeTab === "personal" ? "text-brand-teal" : "text-brand-slate hover:text-white"
                            )}
                        >
                            Personal
                        </button>
                        <button
                            onClick={() => setActiveTab("business")}
                            className={clsx(
                                "relative z-10 px-8 py-3 rounded-full text-sm font-semibold transition-colors duration-300 min-w-[140px]",
                                activeTab === "business" ? "text-brand-teal" : "text-brand-slate hover:text-white"
                            )}
                        >
                            Business
                        </button>
                    </div>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {(activeTab === "personal" ? personalFeatures : businessFeatures).map((feature, idx) => (
                        <div
                            key={feature.title}
                            className="group p-8 rounded-2xl bg-brand-surface/40 border border-white/5 hover:border-brand-teal/30 hover:bg-brand-surface/60 transition-all duration-300 animate-fade-in"
                            style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                            <div className="w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center mb-6 text-brand-teal group-hover:scale-110 transition-transform duration-300">
                                <feature.icon className="w-6 h-6" weight="fill" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-brand-slate leading-relaxed mb-6">
                                {feature.desc}
                            </p>
                            <div className="flex items-center gap-2 text-brand-teal font-medium text-sm group-hover:gap-3 transition-all">
                                <span>Learn more</span>
                                <ArrowRight className="w-4 h-4" />
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
