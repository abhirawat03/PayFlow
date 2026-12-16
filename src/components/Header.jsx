import { Wallet, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

function Header() {
    return (
        <header className="border-b bg-background">
            <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <Wallet size={22} aria-hidden="true" />
                    </div>

                    <div>
                        <p className="text-xl font-bold tracking-tight">
                            PayFlow
                        </p>

                        <p className="hidden text-xs text-muted-foreground sm:block">
                            Payment gateway simulator
                        </p>
                    </div>
                </div>

                <Badge variant="outline" className="gap-1.5 px-3 py-1.5">
                    <ShieldCheck size={14} aria-hidden="true" />
                    Demo mode
                </Badge>
            </div>
        </header>
    );
}

export default Header;