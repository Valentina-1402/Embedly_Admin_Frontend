import React, { useState } from 'react';
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { Input } from '..';

const AssignedPrefix = ({ data, prefix, handleAccount, accountNumber }) => {
    const handleFormChange = () =>{

    }

    const { userData } = useSelector((store) => store.auth);


    return (
        <div className='mt-3 mr-4 bg-[#FAFAFA] w-[100%] rounded-2xl px-6 py-12'>
            {/* <Input
                type="text"
                label={'Assigned Prefix'}
                name="prefix"
                value={prefix}
                onChange={handleFormChange}
                disabled={true}
                inputConStyle="my-4"
                lableStyle="mb-1 font-semibold text-[11px]"
                inputStyle="flex flex-col bg-[#FFFFFF] border-0 rounded w-full lg:w-[65%] px-2 text-[#000000] text-xs py-3 mt-3"
            />   */}

            <Input
                type="text"
                label={'Account Number'}
                value={accountNumber}
                name="accountNumber"
                onChange={handleAccount}
                disabled={true}
                inputConStyle="my-4"
                lableStyle="mb-1 font-semibold text-[11px]"
                inputStyle="flex flex-col bg-[#FFFFFF] border-0 rounded w-full lg:w-[65%] px-2 text-[#000000] text-xs py-3 mt-3"
            />        
        </div>
    )
}
AssignedPrefix.propTypes = {
    data: PropTypes.object,
    viewAction: PropTypes.func,
};

export default AssignedPrefix