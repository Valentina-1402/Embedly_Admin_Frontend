import React from 'react'
import PropTypes from "prop-types";
import { Input } from '..'

const CorporateDetails = ({ data }) => {
    // const { BusinessName, EmailAddress, phone, approvalStatus } = data;
    console.log({ data })

    const handleFormChange = () => {

    }
    return (
        <div className='mt-3 mr-4 bg-[#FAFAFA] w-[100%] rounded-2xl px-6 py-12'>
            <p className='font-semibold mb-5'>Review the corporates information below</p>
            <Input
                type="text"
                label={'Company name'}
                value={data?.BusinessName}
                onChange={handleFormChange}
                disabled={true}
                inputConStyle="mt-4"
                lableStyle="mb-1 font-semibold text-[13px]"
                inputStyle="flex flex-col bg-[#EEEEEE] border rounded w-full px-8 text-[#B0B0B0] text-xs py-3"
            /> 

            <Input
                type="email"
                label={'Email'}
                value={data?.EmailAddress}
                onChange={handleFormChange}
                disabled={true}
                inputConStyle="mt-4 "
                lableStyle="mb-1 font-semibold text-[13px]"
                inputStyle="flex flex-col bg-[#EEEEEE] border rounded w-full px-8 text-[#B0B0B0] text-xs py-3"
            /> 

            <Input
                type="phone"
                label={'Phone number'}
                value={data?.PhoneNumber}
                onChange={handleFormChange}
                disabled={true}
                inputConStyle="mt-4 "
                lableStyle="mb-1 font-semibold text-[13px]"
                inputStyle="flex flex-col bg-[#EEEEEE] border rounded w-full px-8 text-[#B0B0B0] text-xs py-3"
            />

            <Input
                type="phone"
                label={'Account number'}
                value={data?.SterlingAccountNumber}
                onChange={handleFormChange}
                disabled={true}
                inputConStyle="mt-4 "
                lableStyle="mb-1 font-semibold text-[13px]"
                inputStyle="flex flex-col bg-[#EEEEEE] border rounded w-full px-8 text-[#B0B0B0] text-xs py-3"
            />   
        </div>
    )
}
CorporateDetails.propTypes = {
    data: PropTypes.object,
    viewAction: PropTypes.func,
};

export default CorporateDetails