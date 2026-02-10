import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { ArrowRight, ShieldCheck, Bank } from "@phosphor-icons/react/dist/ssr";

export function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-teal/20 blur-[120px] rounded-full pointer-events-none opacity-50" />

            <Container className="relative z-10 text-center">
                {/* Trust Signal - More Reassuring, less 'Tech' */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-teal text-sm font-medium mb-8 animate-fade-in">
                    <ShieldCheck className="w-4 h-4" weight="fill" />
                    <span>Regulated · Encrypted · Insured</span>
                </div>

                {/* Headline - Less Marketing, More Value */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 animate-slide-up [text-wrap:balance]">
                    Secure Finances for <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-white">
                        Life & Business.
                    </span>
                </h1>

                {/* Subhead - SMB + Personal Clarity */}
                <p className="text-lg md:text-xl text-brand-slate max-w-2xl mx-auto mb-8 text-balance animate-slide-up" style={{ animationDelay: "0.1s" }}>
                    One platform to manage personal wealth and business operations.
                    Experience total financial clarity without the complexity.
                </p>

                {/* Actions - Reassuring CTAs */}
                <div className="flex flex-col items-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full mb-4">
                        <Button size="lg" className="w-full md:w-auto" icon={<ArrowRight weight="bold" />}>
                            Start for Free
                        </Button>
                        <Button variant="secondary" size="lg" className="w-full md:w-auto" icon={<Bank weight="bold" />}>
                            Explore Business
                        </Button>
                    </div>
                    {/* Trust Microcopy */}
                    <p className="text-xs text-brand-slate/60 flex items-center gap-4">
                        <span>No credit card required</span>
                        <span>•</span>
                        <span>Cancel anytime</span>
                    </p>
                </div>
            </Container>
        </section>
    );
}
