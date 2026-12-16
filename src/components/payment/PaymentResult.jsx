
import {
    CircleCheck,
    CircleX,
    Clock,
    RefreshCw,
    Plus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Alert,
    AlertTitle,
    AlertDescription,
} from "@/components/ui/alert";

import { formatCurrency } from "@/utils/formatCurrency";

import {
    PAYMENT_STATUS,
    MAX_PAYMENT_ATTEMPTS,
} from "@/constants/payment";

const RESULT_CONFIG = {
    [PAYMENT_STATUS.SUCCESS]: {
        title: "Payment successful",
        description:
            "Your simulated payment has been completed successfully.",
        icon: CircleCheck,
        iconClass: "text-green-600",
        backgroundClass: "bg-green-50",
        statusLabel: "Success",
    },

    [PAYMENT_STATUS.FAILED]: {
        title: "Payment failed",
        description: "Your payment could not be completed.",
        icon: CircleX,
        iconClass: "text-red-600",
        backgroundClass: "bg-red-50",
        statusLabel: "Failed",
    },

    [PAYMENT_STATUS.TIMEOUT]: {
        title: "Payment timed out",
        description:
            "The gateway did not respond within 6 seconds.",
        icon: Clock,
        iconClass: "text-amber-600",
        backgroundClass: "bg-amber-50",
        statusLabel: "Timeout",
    },
};

const BRAND_LABELS = {
    visa: "Visa",
    mastercard: "Mastercard",
    amex: "American Express",
};

function PaymentResult({
    status,
    transaction,
    attempts,
    failureReason,
    errorType,
    canRetry,
    onRetry,
    onNewPayment,
}) {
    const config = RESULT_CONFIG[status];

    if (!config || !transaction) return null;

    const Icon = config.icon;

    const isSuccess =
        status === PAYMENT_STATUS.SUCCESS;

    const attemptsRemaining = Math.max(
        0,
        MAX_PAYMENT_ATTEMPTS - attempts
    );

    const description =
        errorType === "network"
            ? "A network error interrupted your payment."
            : config.description;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Payment status</CardTitle>

                <CardDescription>
                    View your transaction result.
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
                <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-center space-y-4 py-6 text-center"
                >
                    <div
                        className={`flex size-20 items-center justify-center rounded-full ${config.backgroundClass}`}
                    >
                        <Icon
                            className={`size-10 ${config.iconClass}`}
                            aria-hidden="true"
                        />
                    </div>

                    <h2 className={`text-xl font-semibold ${config.iconClass}`}>
                        {config.title}
                    </h2>

                    <p className="max-w-sm text-sm text-muted-foreground">
                        {description}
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

                {!isSuccess && failureReason && (
                    <Alert variant="destructive">
                        <CircleX aria-hidden="true" />

                        <AlertTitle>
                            {errorType === "network"
                                ? "Network error"
                                : status === PAYMENT_STATUS.TIMEOUT
                                    ? "Request timeout"
                                    : errorType === "gateway"
                                        ? "Gateway rejection"
                                        : "Payment error"}
                        </AlertTitle>

                        <AlertDescription>
                            {failureReason}
                        </AlertDescription>
                    </Alert>
                )}

                <div className="space-y-4 rounded-lg bg-muted/50 p-4 text-sm">
                    <div className="flex items-start justify-between gap-4">
                        <span className="shrink-0 text-muted-foreground">
                            Transaction ID
                        </span>

                        <span className="min-w-0 break-all text-right font-mono text-xs">
                            {transaction.id}
                        </span>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        <span className="text-muted-foreground">
                            Payment method
                        </span>

                        <span className="text-right font-medium">
                            {BRAND_LABELS[transaction.cardBrand] || "Card"}{" "}
                            •••• {transaction.last4}
                        </span>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">
                            Status
                        </span>

                        <span className={`font-medium ${config.iconClass}`}>
                            {config.statusLabel}
                        </span>
                    </div>
                </div>

                {!isSuccess && attemptsRemaining === 0 && (
                    <Alert variant="destructive">
                        <AlertTitle>
                            Maximum payment attempts reached
                        </AlertTitle>

                        <AlertDescription>
                            This transaction cannot be retried.
                            Start a new payment to try again.
                        </AlertDescription>
                    </Alert>
                )}

                <div className="space-y-3">
                    {canRetry && (
                        <Button
                            onClick={onRetry}
                            className="h-11 w-full"
                        >
                            <RefreshCw
                                className="size-4"
                                aria-hidden="true"
                            />

                            Retry payment ({attemptsRemaining} remaining)
                        </Button>
                    )}

                    <Button
                        variant={canRetry ? "outline" : "default"}
                        onClick={onNewPayment}
                        className="h-11 w-full"
                    >
                        <Plus
                            className="size-4"
                            aria-hidden="true"
                        />

                        New payment
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

export default PaymentResult;
