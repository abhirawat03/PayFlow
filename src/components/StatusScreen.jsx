
import ProcessingScreen from "@/components/payment/ProcessingScreen";
import PaymentResult from "@/components/payment/PaymentResult";

import { PAYMENT_STATUS } from "@/constants/payment";

function StatusScreen({ payment, onNewPayment }) {
    const {
        status,
        currentTransaction,
        attempts,
        failureReason,
        errorType,
        canRetry,
        retryPayment,
    } = payment;

    if (status === PAYMENT_STATUS.IDLE) {
        return null;
    }

    if (status === PAYMENT_STATUS.PROCESSING) {
        return (
            <ProcessingScreen
                transaction={currentTransaction}
                attempts={attempts}
            />
        );
    }

    return (
        <PaymentResult
            status={status}
            transaction={currentTransaction}
            attempts={attempts}
            failureReason={failureReason}
            errorType={errorType}
            canRetry={canRetry}
            onRetry={retryPayment}
            onNewPayment={onNewPayment}
        />
    );
}

export default StatusScreen;
