

const Message = ({ message, errors = [], type = "error" }) => {
    if (!message && errors.length === 0) return null;

    return (
        <div className={`message message-${type}`} role="alert">
            {message && <p>{message}</p>}

            {errors.length > 0 && (
                <ul>
                    {errors.map((error, index) => (
                        <li key={index}>{error}</li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Message;
