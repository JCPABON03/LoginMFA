const Button = ({ children, onClick, type="button", variant="primary" }) => {
    return (
        <button
            className={`ui-button ${variant === "secondary" ? "secondary" : ""}`}
            type={type}
            onClick={onClick}
        >
            {children}
        </button>
    );
};

export default Button;
