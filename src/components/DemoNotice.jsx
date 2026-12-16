import { Info } from "lucide-react";

import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert";

function DemoNotice() {
    return (
        <Alert>
            <Info aria-hidden="true" />

            <AlertTitle>Test environment</AlertTitle>

            <AlertDescription>
                Use test card details only. This application
                simulates payment outcomes and does not process
                real transactions.
            </AlertDescription>
        </Alert>
    );
}

export default DemoNotice;