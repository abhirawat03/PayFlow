
import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { formatCurrency } from "@/utils/formatCurrency";
import { MAX_PAYMENT_ATTEMPTS } from "@/constants/payment";

function ProcessingScreen({ transaction, attempts }) {
    if (!transaction) return null;

    return (
        <Card aria-busy="true">
            <CardHeader>
                <CardTitle>Payment status</CardTitle>

                <CardDescription>
                    Track your payment progress.
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
                <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-center space-y-4 py-6 text-center"
                >
                    <div className="flex size-20 items-center justify-center rounded-full bg-blue-50">
                        <LoaderCircle
                            className="size-10 animate-spin text-blue-600 motion-reduce:animate-none"
                            aria-hidden="true"
                        />
                    </div>

                    <h2 className="text-xl font-semibold">
                        Processing payment
                    </h2>

                    <p className="max-w-sm text-sm text-muted-foreground">
                        Please wait while we process your transaction.
                        Do not refresh or close this page.
                    </p>

                    <p className="text-3xl font-bold tracking-tight">
                        {formatCurrency(
                            transaction.amount,
                            transaction.currency
                        )}
                    </p>

                    <Badge variant="secondary">
                        Attempt {attempts} of {MAX_PAYMENT_ATTEMPTS}
                    </Badge>
                </div>

                <div className="space-y-4 rounded-lg bg-muted/50 p-4 text-sm">
                    <div className="flex items-start justify-between gap-4">
                        <span className="shrink-0 text-muted-foreground">
                            Transaction ID
                        </span>

                        <span
                            title={transaction.id}
                            className="min-w-0 break-all text-right font-mono text-xs"
                        >
                            {transaction.id}
                        </span>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        <span className="text-muted-foreground">
                            Payment method
                        </span>

                        <span className="font-medium">
                            {transaction.cardBrand === "amex"
                                ? "American Express"
                                : transaction.cardBrand === "mastercard"
                                    ? "Mastercard"
                                    : "Visa"}{" "}
                            •••• {transaction.last4}
                        </span>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">
                            Status
                        </span>

                        <span className="font-medium text-blue-600">
                            Processing
                        </span>
                    </div>
                </div>

                <Button
                    disabled
                    className="h-11 w-full"
                >
                    <LoaderCircle
                        className="size-4 animate-spin motion-reduce:animate-none"
                        aria-hidden="true"
                    />

                    Processing payment...
                </Button>
            </CardContent>
        </Card>
    );
}

export default ProcessingScreen;
