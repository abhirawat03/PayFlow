import { Wifi } from "lucide-react";
import CardBrand from "@/components/CardBrand";

function CardPreview({
    cardholderName = "",
    cardNumber = "",
    expiryDate = "",
    brand = "unknown",
}) {
    return (
        <section className="space-y-3">
            <h2 className="text-sm font-medium">
                Live card preview
            </h2>

            <div className="mx-auto flex aspect-[1.586] w-full max-w-md flex-col justify-between rounded-2xl bg-linear-to-br from-slate-950 via-slate-800 to-slate-600 p-5 text-white shadow-lg sm:p-6">

                {/* Card header */}
                <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">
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
                        className="h-8 w-11 rounded-md bg-linear-to-br from-yellow-100 to-yellow-600"
                    />

                    <Wifi
                        size={23}
                        className="rotate-90 text-white/80"
                        aria-hidden="true"
                    />
                </div>

                {/* Card number */}
                <p className="whitespace-nowrap font-mono text-[clamp(0.95rem,4vw,1.5rem)] font-medium tracking-wide">
                    {cardNumber || "•••• •••• •••• ••••"}
                </p>

                {/* Card footer */}
                <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0 flex-1">
                        <p className="text-[9px] text-white/60">
                            CARDHOLDER NAME
                        </p>

                        <p className="truncate text-xs font-medium uppercase sm:text-sm">
                            {cardholderName || "YOUR NAME"}
                        </p>
                    </div>

                    <div className="shrink-0">
                        <p className="text-[9px] text-white/60">
                            EXPIRES
                        </p>

                        <p className="text-xs font-medium sm:text-sm">
                            {expiryDate || "MM/YY"}
                        </p>
                    </div>

                    <CardBrand brand={brand} />
                </div>
            </div>
        </section>
    );
}

export default CardPreview;