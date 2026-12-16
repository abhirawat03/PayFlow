import { CreditCard, LockKeyhole } from "lucide-react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

function PaymentForm() {
    return (
        <Card className="gap-5 shadow-sm">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">
                        Payment details
                    </CardTitle>

                    <CreditCard
                        size={20}
                        className="text-muted-foreground"
                        aria-hidden="true"
                    />
                </div>

                <CardDescription>
                    Fill in your card information below.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <form
                    className="space-y-5"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <Separator />

                    {/* Cardholder name */}
                    <div className="space-y-2">
                        <Label htmlFor="cardholderName">
                            Cardholder name
                        </Label>

                        <Input
                            id="cardholderName"
                            name="cardholderName"
                            placeholder="Name on card"
                            className="h-11"
                        />
                    </div>

                    {/* Card number */}
                    <div className="space-y-2">
                        <Label htmlFor="cardNumber">
                            Card number
                        </Label>

                        <div className="relative">
                            <Input
                                id="cardNumber"
                                name="cardNumber"
                                placeholder="0000 0000 0000 0000"
                                inputMode="numeric"
                                className="h-11 pr-11"
                            />

                            <CreditCard
                                size={18}
                                aria-hidden="true"
                                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                            />
                        </div>
                    </div>

                    {/* Expiry date and CVV */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="expiryDate">
                                Expiry date
                            </Label>

                            <Input
                                id="expiryDate"
                                name="expiryDate"
                                placeholder="MM/YY"
                                inputMode="numeric"
                                className="h-11"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="cvv">CVV</Label>

                            <Input
                                id="cvv"
                                name="cvv"
                                type="password"
                                placeholder="•••"
                                inputMode="numeric"
                                className="h-11"
                            />
                        </div>
                    </div>

                    {/* Payment amount and currency */}
                    <div className="space-y-2">
                        <Label htmlFor="amount">
                            Payment amount
                        </Label>

                        <div className="flex gap-2">
                            <Select defaultValue="INR">
                                <SelectTrigger
                                    aria-label="Payment currency"
                                    className="h-11! w-25 shrink-0"
                                >
                                    <SelectValue />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="INR">
                                        INR (₹)
                                    </SelectItem>

                                    <SelectItem value="USD">
                                        USD ($)
                                    </SelectItem>
                                </SelectContent>
                            </Select>

                            <Input
                                id="amount"
                                name="amount"
                                type="text"
                                inputMode="decimal"
                                placeholder="0.00"
                                className="h-11 min-w-0"
                            />
                        </div>
                    </div>

                    {/* Submit button */}
                    <Button
                        type="submit"
                        disabled
                        className="h-12 w-full text-base"
                    >
                        <LockKeyhole size={17} aria-hidden="true" />
                        Pay now
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                        Use test card details only. No real money will be charged.
                    </p>
                </form>
            </CardContent>
        </Card>
    );
}

export default PaymentForm;