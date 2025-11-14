import React, { useState } from 'react';
import { BsEyeFill, BsEyeSlashFill } from 'react-icons/bs';

const Input = React.forwardRef(({ type, label, value, onChange, placeholder, labelStyle, inputStyle, inputConStyle, options, id, name, hidden, disablePaste, togglePassword }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const handlePaste = (e) => {
        if (disablePaste) {
            e.preventDefault(); // Prevent paste action if disablePaste prop is true
        }
    };

    const inputElement = type === 'select' && Array.isArray(options) ? (
        <select
            ref={ref}
            className={`${inputStyle}`}
            value={value}
            id={id}
            name={name}
            onChange={(e) => onChange(e)}
            placeholder={placeholder}
        >
            {options.map((option, index) => (
                <option key={index} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    ) : (
        type === 'checkbox' ? (
            <input
                ref={ref}
                className={`${inputStyle}`}
                type={type}
                checked={value}
                name={name}
                id={id}
                onChange={(e) => onChange(e)}
                hidden={hidden}
            />
        ) : (
            <div className="relative">
                <input
                    ref={ref}
                    className={`${inputStyle}`}
                    type={showPassword ? 'text' : type} // Dynamically change type based on showPassword state
                    value={value}
                    name={name}
                    id={id}
                    onChange={(e) => onChange(e)}
                    onPaste={handlePaste} // Add onPaste event handler
                    placeholder={placeholder}
                    hidden={hidden}
                />
                {togglePassword && <span
                    className="absolute top-1 right-0 mr-2 mt-2 cursor-pointer"
                    onMouseEnter={() => setShowPassword(true)}
                    onMouseLeave={() => setShowPassword(false)}
                >
                    {showPassword ? <BsEyeFill /> : <BsEyeSlashFill />}
                </span>}
            </div>
        )
    );

    return (
        <div className={`${inputConStyle}`}>
            <label className={`${labelStyle}`}>{label}</label>
            {inputElement}
        </div>
    );
});

export default Input;
