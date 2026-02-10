import { Container } from "@/components/atoms/Container";
import { Bank, ShieldCheck, Globe, CreditCard, LockKey } from "@phosphor-icons/react/dist/ssr";

export function TrustTicker() {
    const partners = [
        { name: "HDFC Bank", icon: Bank },
        { name: "PCI-DSS Compliant", icon: ShieldCheck },
        { name: "ISO 27001", icon: LockKey },
        { name: "RBI Regulated", icon: Globe },
        { name: "Visa", icon: CreditCard },
    ];

    return (
        <section className="py-10 border-y border-white/5 bg-brand-surface/30 backdrop-blur-sm">
            <Container>
                <p className="text-center text-sm font-medium text-brand-slate/60 mb-8 uppercase tracking-widest">
                    Trusted by over 10,000 businesses & individuals
                </p>

                {/* Simple Flex Grid for Partners (Replace with Marquee if needed later) */}
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale transition-all duration-300 hover:grayscale-0 hover:opacity-100">
                    {partners.map((partner) => (
                        <div key={partner.name} className="flex items-center gap-2 text-white/80 select-none">
                            <partner.icon weight="duotone" className="w-6 h-6 md:w-8 md:h-8" />
                            <span className="text-sm md:text-lg font-semibold tracking-tight">{partner.name}</span>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
