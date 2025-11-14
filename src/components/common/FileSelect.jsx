import React from "react";
import upload from '../../assets/upload.svg'

const FileSelect = ({ label, value, onChange, width, required, height }) => {
    return (
        <div className="mb-5 w-[100%] md:w-[48%]">
            <label className="text-xs text-[#606062]" >{label} {required && <span className='text-[#DB353A] cursor-pointer'>**</span>}</label>

            <div className="relative flex px-3 my-1" style={{color:'#606062', overflow:"hidden", height:height || '48px', backgroundColor:"#FCF7F7", border:"1px dashed #CAC2C3"}}>
                <label className="flex items-center justify-between w-[100%] cursor-pointer" htmlFor={label}><p className="text-xs"> Click to upload or drag and drop file </p><img className="float-right" src={upload} alt="upload-icon" /></label>
                <input
                    className="hidden"
                    id={label}
                    type="file"
                    value={value}
                    onChange={onChange}
                />  
            </div>
            <p className="text-xs">No file uploaded</p>
            
        </div>
    );
};

export default FileSelect;