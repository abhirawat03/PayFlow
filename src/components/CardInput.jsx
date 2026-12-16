import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CardBrand from "@/components/CardBrand";
import FieldError from "@/components/FieldError";

function CardInput({
    value,
    brand,
    error,
    onChange,
    onBlur,
}) {
    return (
        <div className="space-y-2">
            <Label htmlFor="cardNumber">
                Card number
            </Label>

            <div className="relative">
                <Input
                    id="cardNumber"
                    name="cardNumber"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="0000 0000 0000 0000"
                    value={value}
                    onChange={(event) =>
                        onChange(event.target.value)
                    }
                    onBlur={onBlur}
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                        error ? "cardNumber-error" : undefined
                    }
                    className="h-11 pr-20"
                />

                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                    <CardBrand brand={brand} />
                </div>
            </div>

            <FieldError
                id="cardNumber-error"
                error={error}
            />
        </div>
    );
}

export default CardInput;