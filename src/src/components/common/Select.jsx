import React from 'react';

const Select = React.forwardRef(({ label, value, onChange, lableStyle, selectStyle, inputConStyle, options, disabled }, ref) => {
    return (
        <div className={`${inputConStyle}`}>
            <label className={`${lableStyle}`}>{label}</label>
            <select name={label} id={label} disabled={disabled} className={`${selectStyle}`} ref={ref} value={value} onChange={onChange}>
                {
                    options.map((opt, index)=>{
                        return <option value={opt} key={index}>{opt}</option>
                    })
                }
            </select>
        </div>
    );
});

export default Select;
