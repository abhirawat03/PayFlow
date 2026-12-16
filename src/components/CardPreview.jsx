import { Wifi } from "lucide-react";
import CardBrand from "@/components/CardBrand";

const cardStyles = {
    visa: "from-slate-950 via-slate-800 to-slate-600",
    mastercard: "from-zinc-950 via-zinc-800 to-zinc-600",
    amex: "from-sky-950 via-sky-800 to-sky-600",
    unknown: "from-slate-950 via-slate-800 to-slate-600",
};

function CardPreview({
    cardholderName = "",
    cardNumber = "",
    expiryDate = "",
    brand = "unknown",
}) {
    const gradient = cardStyles[brand] || cardStyles.unknown;

    return (
        <section className="space-y-3">
            <h2 className="text-sm font-medium">
                Live card preview
            </h2>

            <div
                className={`relative isolate mx-auto aspect-[1.586] w-full max-w-md overflow-hidden rounded-2xl bg-linear-to-br ${gradient} p-5 text-white shadow-xl sm:p-6`}
            >
                {/* Decorative background */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-32 -right-24 -z-10 size-80 rounded-full border border-white/10"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -right-16 -z-10 size-80 rounded-full border border-white/10"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-16 -right-8 -z-10 size-80 rounded-full border border-white/10"
                />

                <div className="flex h-full flex-col justify-between">
                    {/* Card header */}
                    <div className="flex items-center justify-between">
                        <span className="text-lg font-bold tracking-tight">
                            PayFlow.
                        </span>

                        <span className="text-[10px] tracking-widest text-white/70">
                            DEMO CARD
                        </span>
                    </div>

                    {/* Card chip */}
                    <div className="flex items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="relative h-8 w-11 overflow-hidden rounded-md border border-yellow-200/40 bg-linear-to-br from-yellow-100 to-yellow-600"
                        >
                            <div className="absolute inset-x-0 top-1/3 border-t border-yellow-800/40" />

                            <div className="absolute inset-x-0 bottom-1/3 border-t border-yellow-800/40" />

                            <div className="absolute inset-y-0 left-1/3 border-l border-yellow-800/40" />

                            <div className="absolute inset-y-0 right-1/3 border-l border-yellow-800/40" />
                        </div>

                        <Wifi
                            size={23}
                            className="rotate-90 text-white/80"
                            aria-hidden="true"
                        />
                    </div>

                    {/* Card number */}
                    <p className="whitespace-nowrap font-mono text-[clamp(0.95rem,4vw,1.5rem)] font-medium tracking-wider">
                        {cardNumber || "•••• •••• •••• ••••"}
                    </p>

                    {/* Card footer */}
                    <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0 flex-1">
                            <p className="text-[9px] tracking-wider text-white/60">
                                CARDHOLDER NAME
                            </p>

                            <p className="truncate text-xs font-medium uppercase sm:text-sm">
                                {cardholderName || "YOUR NAME"}
                            </p>
                        </div>

                        <div className="shrink-0">
                            <p className="text-[9px] tracking-wider text-white/60">
                                EXPIRES
                            </p>

                            <p className="text-xs font-medium sm:text-sm">
                                {expiryDate || "MM/YY"}
                            </p>
                        </div>

                        <div className="shrink-0">
                            <CardBrand brand={brand} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CardPreview;