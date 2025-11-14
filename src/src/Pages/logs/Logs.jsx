import React, { useEffect, useState } from 'react'
import EmptyState from '../../components/common/EmptyState';
import { Input, TableHeader, TableRow } from '../../components';
import fprofile from '../../assets/fprofileimg.svg'
import activeUser from '../../assets/activeUser.svg';
import arrowDown from '../../assets/arrowDown.svg';
import { useDispatch, useSelector } from 'react-redux';
import { InitiatorApprover } from '../../features/admin/adminSlice';
import BigBtnLoading from '../../helper/BigBtnLoading';

const Logs = () => {
    const [showActiveDropdown, setShowActiveDropdown] = useState(false);
    const [formdata, setFormdata] = useState({
        logs: "Initiator"
    })
    const dispatch = useDispatch()
    const { isLoading, loginStatus, errorMessage, InitiatorApproverData, InitiatorApproverStatus } = useSelector(
        (store) => store.admin
    );

    const tableColumns = ['Activity', 'User', 'Date', 'IP Address',];

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormdata((prevFormData) => ({ ...prevFormData, [name]: value }))
    }

    const options = [
        { value: "Initiator", label: "Initiator" },
        { value: "Approver", label: "Approver" },
    ];
    // console.log({ formdata, isLoading })
    // console.log({ InitiatorApproverData })
    useEffect(() => {
        // Check if the selected option has changed
        if (formdata.logs === "Initiator" || formdata.logs === "Approver") {
            // Dispatch the action based on the selected option
            dispatch(InitiatorApprover(formdata));
        }
    }, [formdata.logs, dispatch])
    if (isLoading) {
        return <BigBtnLoading />;
    }

    if (!InitiatorApproverData?.Items || InitiatorApproverData?.Items?.length === 0) {
        return (
            <div className='md:mt-4'>
                <div className="bg-[#ffffff] rounded-2xl p-10 w-[95%] md:w-[100%] md:h-[90vh] h-auto flex flex-col mb-6 md:mb-0">
                    <div className="flex items-center justify-center">
                        <EmptyState title="No Embedly Virtual accounts generated" text="Recent Embedly Virtual accounts generated will show up here" bgColor="white" />
                    </div>
                </div>
            </div>
        );
    }
    return (
        <>
            {/* table */}
            <div className='md:mt-4'>
                <div className="bg-[#ffffff] rounded-2xl p-10 w-[95%] md:w-[100%] md:h-[90vh] h-auto flex flex-col mb-6 md:mb-0">
                    <div className='pt-4'>
                        <div className="relative overflow-x-auto sm:rounded-lg">
                                <div className='bg-[#FAFAFA] relative flex px-4 w-[50%] md:w-[20%] rounded-lg py-2'>
                                <img src={activeUser} alt="active-user" className='' />
                                    <Input
                                        type="select"
                                        // label="Category"
                                        // value={formData.businessCategory}
                                        // onChange={handleBusinessChange}
                                        options={options}
                                        inputConStyle=" "
                                        name="logs"
                                        id="logs"
                                        lableStyle="mb-1 font-semibold text-[13px]"
                                        inputStyle="flex flex-col rounded w-full "
                                        onChange={handleChange}
                                    />
                                </div>
                                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 ">
                                <TableHeader columns={tableColumns} hasCheckbox={false} />
                                <TableRow tableData={InitiatorApproverData.Items} hasCheckbox={false} />
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            {/* Empty state */}

        </>
    )
}

export default Logs