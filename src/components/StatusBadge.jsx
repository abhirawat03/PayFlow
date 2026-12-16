import {
    CircleCheck,
    CircleX,
    Clock,
    LoaderCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

const statusConfig = {
    success: {
        label: "Success",
        icon: CircleCheck,
        className: "border-green-200 bg-green-50 text-green-700",
    },
    failed: {
        label: "Failed",
        icon: CircleX,
        className: "border-red-200 bg-red-50 text-red-700",
    },
    timeout: {
        label: "Timeout",
        icon: Clock,
        className: "border-amber-200 bg-amber-50 text-amber-700",
    },
    processing: {
        label: "Processing",
        icon: LoaderCircle,
        className: "border-blue-200 bg-blue-50 text-blue-700",
    },
};

function StatusBadge({ status }) {
    const config = statusConfig[status];

    if (!config) {
        return <Badge variant="outline">Unknown</Badge>;
    }

    const Icon = config.icon;

    return (
        <Badge
            variant="outline"
            className={`gap-1.5 ${config.className}`}
        >
            <Icon
                className={`size-3.5 ${status === "processing" ? "animate-spin" : ""
                    }`}
                aria-hidden="true"
            />

            {config.label}
        </Badge>
    );
}

export default StatusBadge;