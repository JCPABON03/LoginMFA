import React from "react";

const Input = ({ type = "text", placeholder = "", value, onChange, error }) => {
    return (
        <div className="ui-input-group">
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`ui-input ${error ? "ui-input-error" : ""}`}
            />
        </div>
    );
};

export default Input;
