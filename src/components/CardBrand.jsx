import { CreditCard } from "lucide-react";

function CardBrand({ brand = "unknown" }) {
    switch (brand) {
        case "visa":
            return (
                <span className="text-xl font-black italic tracking-tight">
                    VISA
                </span>
            );

        case "mastercard":
            return (
                <div
                    className="flex items-center"
                    role="img"
                    aria-label="Mastercard"
                >
                    <span className="size-7 rounded-full bg-[#eb001b]" />
                    <span className="-ml-3 size-7 rounded-full bg-[#f79e1b]/90" />
                </div>
            );

        case "amex":
            return (
                <span
                    aria-label="American Express"
                    className="text-lg font-black italic tracking-tight"
                >
                    AMEX
                </span>
            );

        default:
            return <CreditCard size={26} aria-hidden="true" />;
    }
}

export default CardBrand;