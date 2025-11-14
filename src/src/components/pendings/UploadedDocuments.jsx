import React from 'react'
import PropTypes from "prop-types";
import { IoDocumentText } from "react-icons/io5";
import { MdOutlineFileDownload } from "react-icons/md";
import { Document } from '..';

const UploadedDocuments = ({ data }) => {
    // const docs = [...Array(4).keys()];
    return (
        <div className='mt-3 mr-4 bg-[#FAFAFA] w-[100%] rounded-2xl px-6 py-12'>
            <p className='font-semibold mb-5'>Download and review the uploaded documents</p>

            {data.map((value, index) => <Document key={index} data={value}/> )}
        </div>
    )
}
UploadedDocuments.propTypes = {
    data: PropTypes.array,
    viewAction: PropTypes.func,
};

export default UploadedDocuments