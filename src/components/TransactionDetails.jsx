import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Separator } from "@/components/ui/separator";

import StatusBadge from "@/components/StatusBadge";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

const brandLabels = {
    visa: "Visa",
    mastercard: "Mastercard",
    amex: "American Express",
    unknown: "Unknown",
};

function DetailRow({ label, children }) {
    return (
        <div className="flex items-start justify-between gap-4">
            <span className="shrink-0 text-sm text-muted-foreground">
                {label}
            </span>

            <div className="min-w-0 break-all text-right text-sm font-medium">
                {children}
            </div>
        </div>
    );
}

function TransactionDetails({ transaction, onClose }) {
    return (
        <Dialog
            open={Boolean(transaction)}
            onOpenChange={(open) => {
                if (!open) onClose();
            }}
        >
            {transaction && (
                <DialogContent className="max-h-[90dvh] overflow-y-auto bg-white sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Transaction details</DialogTitle>

                        <DialogDescription>
                            View information about your payment.
                        </DialogDescription>
                    </DialogHeader>

                    {/* Payment overview */}
                    <div className="space-y-3 rounded-xl bg-muted/50 p-5 text-center">
                        <p className="text-sm text-muted-foreground">
                            Payment amount
                        </p>

                        <p className="break-all text-3xl font-bold tracking-tight">
                            {formatCurrency(
                                transaction.amount,
                                transaction.currency
                            )}
                        </p>

                        <StatusBadge status={transaction.status} />
                    </div>

                    {/* Transaction information */}
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">
                                Transaction ID
                            </p>

                            <p className="select-all break-all rounded-md bg-muted p-3 font-mono text-xs">
                                {transaction.id}
                            </p>
                        </div>

                        <Separator />

                        <DetailRow label="Date & time">
                            {formatDate(transaction.timestamp)}
                        </DetailRow>

                        <DetailRow label="Currency">
                            {transaction.currency}
                        </DetailRow>

                        <DetailRow label="Card type">
                            {brandLabels[transaction.cardBrand] || "Unknown"}
                        </DetailRow>

                        <DetailRow label="Card number">
                            •••• {transaction.last4 || "••••"}
                        </DetailRow>

                        <DetailRow label="Attempts">
                            {transaction.attempts ?? 1} of 3
                        </DetailRow>

                        {transaction.failureReason && (
                            <>
                                <Separator />

                                <div className="space-y-2">
                                    <p className="text-sm font-medium">
                                        Failure reason
                                    </p>

                                    <p className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive">
                                        {transaction.failureReason}
                                    </p>
                                </div>
                            </>
                        )}
                    </div>
                </DialogContent>
            )}
        </Dialog>
    );
}

export default TransactionDetails;