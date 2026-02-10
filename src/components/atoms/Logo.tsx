import { Wallet } from "@phosphor-icons/react/dist/ssr";

export function Logo() {
    return (
        <div className="flex items-center gap-2 text-white select-none">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-teal to-brand-teal-dim flex items-center justify-center shadow-[0_0_15px_rgba(45,212,191,0.3)]">
                <Wallet weight="fill" className="text-brand-midnight w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">Fynovo</span>
        </div>
    );
}
