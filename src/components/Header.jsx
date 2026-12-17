import { Wallet } from "lucide-react";

function Header() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-18 max-w-6xl items-center px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Wallet className="size-5" />
          </div>

          <div>
            <h1 className="text-lg font-semibold">
              PayFlow
            </h1>

            <p className="hidden text-xs text-muted-foreground sm:block">
              Payment gateway simulator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;