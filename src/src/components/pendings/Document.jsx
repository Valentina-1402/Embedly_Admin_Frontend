import React from 'react'
import PropTypes from "prop-types";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineFileDownload } from "react-icons/md";

const Document = ({ data }) => {
    return (
        <div className='w-[100%] bg-[#FFFFFF] h-[100px] flex justify-between items-center rounded-2xl p-4 mt-5'>
            <div className='flex items-center'>
                <div className="bg-[#FAFAFA] rounded-lg p-5 text-[#DB353A] w-fit mr-3">
                    <IoDocumentText />
                </div>
                <p className='text-xs font-semibold'>{data?.FileName} <br /> <span className='text-[#B0B0B0] font-light'>PDF</span></p>
            </div>
            <a href={data?.FileUrl} target="_blank" rel="noopener noreferrer" download>
                <MdOutlineFileDownload className='text-3xl text-[#DB353A]'/>
            </a>
        </div>
    )
}
Document.propTypes = {
    data: PropTypes.object,
    viewAction: PropTypes.func,
};

export default Document