import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/utils/formatCurrency";

function PaymentSummary({
    amount = "",
    currency = "INR",
}) {
    const formattedAmount = formatCurrency(amount, currency);

    return (
        <Card className="gap-4 shadow-sm">
            <CardHeader>
                <CardTitle className="text-lg">
                    Payment summary
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-muted-foreground">
                        Payment amount
                    </span>

                    <span className="text-sm font-medium">
                        {formattedAmount}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-muted-foreground">
                        Currency
                    </span>

                    <span className="text-sm font-medium">
                        {currency}
                    </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold">
                        Total amount
                    </span>

                    <span className="break-all text-right text-2xl font-bold tracking-tight">
                        {formattedAmount}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}

export default PaymentSummary;