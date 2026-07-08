import React, { useRef } from "react";

const OTPInput = ({ length = 6, value, onChange }) => {
    const inputsRef = useRef([]);

    const handleChange = (e, index) => {
        const val = e.target.value.replace(/\D/g, ""); // solo números
        if (!val) {
            onChange(prev => {
                const newVal = prev.split("");
                newVal[index] = "";
                return newVal.join("");
            });
            return;
        }

        onChange(prev => {
            const newVal = prev.split("");
            newVal[index] = val[0];
            return newVal.join("");
        });

        // Mover al siguiente input
        if (index < length - 1) {
            inputsRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !value[index] && index > 0) {
            inputsRef.current[index - 1].focus();
        }
    };

    return (
        <div className="otp-container">
            {Array.from({ length }).map((_, i) => (
                <input
                    key={i}
                    ref={el => (inputsRef.current[i] = el)}
                    type="text"
                    maxLength="1"
                    value={value[i] || ""}
                    onChange={(e) => handleChange(e, i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className="otp-box"
                />
            ))}
        </div>
    );
};

export default OTPInput;
