import React from 'react';
import DatePicker from 'react-datepicker'; // Assuming you're importing the DatePicker library
import 'react-datepicker/dist/react-datepicker.css'; // Import the DatePicker styles if needed
import { SlCalender } from "react-icons/sl";

const DateRangeInput = React.forwardRef(
    ({ label, startDate, endDate, onChange, labelStyle, inputContainerStyle }, ref) => {
        return (
            <div className={inputContainerStyle}>
                <label className={labelStyle}>{label}</label>
                <div className='flex justify-center items-center space-x-2 p-2 bg-[#FAFAFA] w-[14rem] rounded-lg'>
                    {/* Replace SlCalender with your custom calendar component */}
                    <SlCalender color='red' />
                    <div className='flex space-x-2'>
                        <DatePicker
                            selected={startDate}
                            onChange={(date) => onChange({ startDate: date, endDate })}
                            selectsStart
                            startDate={startDate}
                            endDate={endDate}
                            dateFormat="MM/dd/yyyy"
                            ref={ref}
                            className='bg-[#FAFAFA] w-20 text-[#DB353A]'
                        />
                        <span className='text-[#DB353A]'> - </span>
                        <DatePicker
                            selected={endDate}
                            onChange={(date) => onChange({ startDate, endDate: date })}
                            selectsEnd
                            startDate={startDate}
                            endDate={endDate}
                            minDate={startDate}
                            dateFormat="MM/dd/yyyy"
                            className='bg-[#FAFAFA] w-20 text-[#DB353A]'
                        />
                    </div>
                </div>
            </div>
        );
    }
);

export default DateRangeInput;
