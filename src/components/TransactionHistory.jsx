import {
    History,
    ReceiptText,
    ChevronRight,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import StatusBadge from "@/components/StatusBadge";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

function TransactionHistory({
    transactions = [],
    onSelectTransaction,
}) {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">
                        Transaction history
                    </CardTitle>

                    <History
                        size={20}
                        className="text-muted-foreground"
                        aria-hidden="true"
                    />
                </div>

                <CardDescription>
                    View and track your previous payments.
                </CardDescription>
            </CardHeader>

            <CardContent>
                {transactions.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed px-4 py-12 text-center">
                        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-muted">
                            <ReceiptText
                                size={26}
                                className="text-muted-foreground"
                                aria-hidden="true"
                            />
                        </div>

                        <h3 className="font-semibold">
                            No transactions yet
                        </h3>

                        <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                            Your payment transactions will appear here
                            once you make your first payment.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Desktop table */}
                        <div className="hidden md:block">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Transaction ID</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Date & time</TableHead>

                                        <TableHead className="text-right">
                                            Details
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {transactions.map((transaction) => (
                                        <TableRow key={transaction.id}>
                                            <TableCell
                                                className="font-mono text-xs"
                                                title={transaction.id}
                                            >
                                                {transaction.id.slice(0, 8)}...
                                            </TableCell>

                                            <TableCell className="font-medium">
                                                {formatCurrency(
                                                    transaction.amount,
                                                    transaction.currency
                                                )}
                                            </TableCell>

                                            <TableCell>
                                                <StatusBadge
                                                    status={transaction.status}
                                                />
                                            </TableCell>

                                            <TableCell className="text-sm text-muted-foreground">
                                                {formatDate(transaction.timestamp)}
                                            </TableCell>

                                            <TableCell className="text-right">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    aria-label={`View transaction ${transaction.id}`}
                                                    onClick={() =>
                                                        onSelectTransaction?.(transaction)
                                                    }
                                                >
                                                    <ChevronRight aria-hidden="true" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>

                        {/* Mobile transaction list */}
                        <div className="space-y-4 md:hidden">
                            {transactions.map((transaction, index) => (
                                <div key={transaction.id}>
                                    <button
                                        type="button"
                                        className="w-full rounded-lg p-2 text-left transition-colors hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-ring"
                                        onClick={() =>
                                            onSelectTransaction?.(transaction)
                                        }
                                        aria-label={`View transaction ${transaction.id}`}
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="min-w-0 space-y-1">
                                                <p className="break-all font-semibold">
                                                    {formatCurrency(
                                                        transaction.amount,
                                                        transaction.currency
                                                    )}
                                                </p>

                                                <p className="font-mono text-xs text-muted-foreground">
                                                    {transaction.id.slice(0, 8)}...
                                                </p>

                                                <p className="text-xs text-muted-foreground">
                                                    {formatDate(transaction.timestamp)}
                                                </p>
                                            </div>

                                            <div className="flex shrink-0 items-center gap-2">
                                                <StatusBadge
                                                    status={transaction.status}
                                                />

                                                <ChevronRight
                                                    size={16}
                                                    className="text-muted-foreground"
                                                    aria-hidden="true"
                                                />
                                            </div>
                                        </div>
                                    </button>

                                    {index < transactions.length - 1 && (
                                        <Separator className="mt-4" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </CardContent>
        </Card>
    );
}

export default TransactionHistory;