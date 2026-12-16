function FieldError({ id, error }) {
    if (!error) return null;

    return (
        <p
            id={id}
            className="text-xs font-medium text-destructive"
            aria-live="polite"
        >
            {error}
        </p>
    );
}

export default FieldError;