
const ConfirmInline = ({
    message,
    onConfirm,
    onCancel,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    disabled = false
}) => {
    return (
        <div className="confirm-inline">
            <p>{message}</p>

            <button
                type="button"
                onClick={onConfirm}
                disabled={disabled}
            >
                {confirmLabel}
            </button>

            <button
                type="button"
                onClick={onCancel}
                disabled={disabled}
            >
                {cancelLabel}
            </button>
        </div>
    );
};

export default ConfirmInline;
