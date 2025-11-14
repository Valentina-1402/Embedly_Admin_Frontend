import React, { useRef, useState, useEffect } from 'react';
import EmptyState from '../../components/common/EmptyState';
import { DateRangeInput, TableHeader, TableRow } from '../../components';
import { useDispatch, useSelector } from 'react-redux';
import { allPartner } from '../../features/admin/adminSlice';
import BigBtnLoading from '../../helper/BigBtnLoading';

const Partners = () => {
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const dateRangeRef = useRef(null);
    const dispatch = useDispatch()
    const { isLoading, loginStatus, errorMessage, allPartnerData, allPartnerStatus } = useSelector(
        (store) => store.admin
    );

    useEffect(() => {
        const last30Days = new Date();
        last30Days.setDate(last30Days.getDate() - 30);

        setDateRange({
            startDate: last30Days,
            endDate: new Date(),
        });
    }, []);

    const handleDateChange = (selectedDates) => {
        setDateRange(selectedDates);
    };

    const tableColumns = ['Business name', 'Email address', 'Onboarding date', 'Accounts generated', 'Action'];

    const tableData = [
        {
            "laptopType": "Apple MacBook Pro 17\"",
            "color": "Silver",
            "type": "Laptop",
            "availability": "Yes",
            "time": {
                "time": "10:00AM",
                "date": "9/10/2023"
            }
        },
        {
            "laptopType": "Microsoft Surface Pro",
            "color": "White",
            "type": "Laptop PC",
            "availability": "Yes",
            "time": {
                "time": "10:00AM",
                "date": "9/10/2023"
            }
        },
        {
            "laptopType": "Microsoft Surface Pro",
            "color": "White",
            "type": "Laptop PC",
            "availability": "Yes",
            "time": {
                "time": "10:00AM",
                "date": "9/10/2023"
            }
        },
        {
            "laptopType": "Apple MacBook Pro 17\"",
            "color": "Silver",
            "type": "Laptop",
            "availability": "No",
            "time": {
                "time": "10:00AM",
                "date": "9/10/2023"
            }
        },
        {
            "laptopType": "Microsoft Surface Pro",
            "color": "White",
            "type": "Laptop PC",
            "availability": "Yes",
            "time": {
                "time": "10:00AM",
                "date": "9/10/2023"
            }
        },
        {
            "laptopType": "Microsoft Surface Pro",
            "color": "White",
            "type": "Laptop PC",
            "availability": "Yes",
            "time": {
                "time": "10:00AM",
                "date": "9/10/2023"
            }
        }
    ]

    useEffect(() => {
        const data = { PageIndex: 1, PageSize: 10 }
        dispatch(allPartner(data))
    }, [])

    // console.log({ allPartnerData })

    if (isLoading) {
        return <BigBtnLoading />;
    }

    if (!allPartnerData.Items || allPartnerData.Items.length === 0) {
        return (
            <div className='md:mt-4'>
                <div className="bg-[#ffffff] rounded-2xl p-10 w-[95%] md:w-[100%] md:h-[90vh] h-auto flex flex-col mb-6 md:mb-0">
                    <div className="flex items-center justify-center">
                        <EmptyState title="No Embedly Virtual accounts generated" text="Recent Embedly virtual accounts generated will show up here" bgColor="white" />
                    </div>
                </div>
            </div>
        );
    }
    return (
        <>

            <div className='md:mt-4'>
                <div className="bg-[#ffffff] rounded-2xl p-10 w-[95%] md:w-[100%] md:h-[90vh] h-auto flex flex-col mb-6 md:mb-0">
                    <div className='pt-4'>
                        <div className="relative overflow-x-auto sm:rounded-lg">
                            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                <TableHeader columns={tableColumns} hasCheckbox={false} />
                                        {/* <TableRow tableData={allPartnerData.Items} hasCheckbox={false} /> */}
                                <TableRow tableData={allPartnerData.Items} hasCheckbox={false} />
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Partners;
