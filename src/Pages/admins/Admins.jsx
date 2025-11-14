import React, { useRef, useState, useEffect } from 'react';
import EmptyState from '../../components/common/EmptyState';
import { DateRangeInput, Modal, TableHeader, TableRow } from '../../components';
import fprofile from '../../assets/fprofileimg.svg'
import { useDispatch, useSelector } from 'react-redux';
import { getAlladmin, hideAdminSuccessModal } from '../../features/admin/adminSlice';
import BigBtnLoading from '../../helper/BigBtnLoading';

const Admins = () => {
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const dispatch = useDispatch()
    const dateRangeRef = useRef(null);
    const { isLoading, isLoadingSt, loginStatus, errorMessage, getAlladminData, getAlladminStatus, adminModifySuccess, modifyadminData, } = useSelector(
        (store) => store.admin
    );

    useEffect(() => {
        const last30Days = new Date();
        last30Days.setDate(last30Days.getDate() - 30);

        setDateRange({
            startDate: last30Days,
            endDate: new Date(),
        });
        dispatch(getAlladmin())
    }, [dispatch]);

    const handleDateChange = (selectedDates) => {
        setDateRange(selectedDates);
    };

    // console.log({ getAlladminData })

    const tableColumns = ['Staff name', 'Email address', 'Role', 'Action'];

    if (!getAlladminData || getAlladminData.length === 0) {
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
                {isLoading ? <BigBtnLoading /> : (<div className="bg-[#ffffff] rounded-2xl p-10 w-[95%] md:w-[100%] md:h-[90vh] h-auto flex flex-col mb-6 md:mb-0">
                    <div className='pt-4'>
                        <div className="relative overflow-x-auto sm:rounded-lg">
                            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                <TableHeader columns={tableColumns} hasCheckbox={false} />
                                <TableRow tableData={getAlladminData} hasCheckbox={false} />
                            </table>
                        </div>
                    </div>
                </div>)}

                {/* Success Modal */}
                <Modal
                    state='success'
                    title={modifyadminData}
                    // desc='Your account would be validated within the next 24hours. Thank you for choosing Sterling'
                    actions={[
                        {
                            text: 'Okay',
                            action: () => { console.log("hello"); dispatch(hideAdminSuccessModal()); }

                        },
                    ]}
                    show={adminModifySuccess}
                />
            </div>
        </>
    );
};

export default Admins;
