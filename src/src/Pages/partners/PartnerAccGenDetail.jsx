import React, { useEffect, useRef, useState } from 'react'
import { FaHashtag, FaRegMoneyBill1 } from "react-icons/fa6";
import { BsFillPersonFill } from "react-icons/bs";
import { Button, DateRangeInput, TableHeader, TableRow, TransactionTable } from '../../components';
import EmptyState from '../../components/common/EmptyState';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getAccByaccNum, getAccCulmulative } from '../../features/admin/adminSlice';
import useExportToXlsx from '../../hooks/useExportToXlsx';
import BigBtnLoading from '../../helper/BigBtnLoading';
import { data } from 'autoprefixer';
import BtnLoading from '../../helper/BtnLoading';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const PartnerAccGenDetail = () => {
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const dateRangeRef = useRef(null);
    const { id, name, accnumber } = useParams()
    const params = { id, name, accnumber }
    const dispatch = useDispatch()
    const { getAccByaccNumData, getAccByaccNumStatus, AccByaccNumData, isLoading, AccCumulativeData, AccByaccNumStatus, } = useSelector(
        (store) => store.admin
    );
    const { checked } = useSelector(
        (store) => store.checkbox
    );
    const exportToXlsx = useExportToXlsx()

    useEffect(() => {
        const last30Days = new Date();
        last30Days.setDate(last30Days.getDate() - 30);

        setDateRange({
            startDate: last30Days,
            endDate: new Date(),
        });

        dispatch(getAccByaccNum({ accountNumber: accnumber, skip: 0, take: 10 }))
        dispatch(getAccCulmulative({ accountNumber: accnumber }))
        // dispatch(getAccByaccNum({ accountNumber: accnumber, skip: 0, take: 10 }))
    }, []);

    // console.log(AccByaccNumData)

    const handleDateChange = (selectedDates) => {
        setDateRange(selectedDates);
    };
    const tableColumns = ['Sender', 'Date', 'Amount', 'Action'];

    console.log(AccCumulativeData)
    const handleExport = () => {
        const apiData = AccByaccNumData.data?.transactions;
        const fileName = (`${name}-${accnumber}-${new Date().getMilliseconds()}`)?.split(" ").join("") + 'Transaction-History';
        exportToXlsx(apiData, fileName);
    };

    if (isLoading) {
        <BigBtnLoading />
    }

    // console.log(checked)
    return (
        <div className='space-y-10'>
            <div className="md:mt-4 md:flex space-x-5 w-[100%] flex flex-col md:flex-row items-center">
                <div className="bg-[#FAFAFA] rounded-2xl p-10 w-[100%] md:h-[370px] h-auto flex flex-col space-y-10 mb-6 md:mb-0">
                    <div>
                        <p className="font-bold md:text-base text-[14px]">Embedly Virtual account details</p>
                    </div>

                    <div className="md:flex justify-between md:justify-normal md:space-x-4 space-y-3 md:space-y-0">
                        <div className="bg-white rounded-2xl h-[180px] md:h-[200px] md:w-[25%] w-[100%] space-y-5 p-6">
                            <div className="h-10 w-10 rounded-full bg-[#FFF2F2] flex items-center justify-center"><BsFillPersonFill color="#DB353A" /></div>
                            <p className="text-[#B0B0B0] text-[10px] md:text-base ">Assigned customer</p>
                            <p className="text-[#303030] text-[10px] md:text-[16px]">{name}</p>
                        </div>
                        <div className="bg-white rounded-2xl h-[180px] md:h-[200px] md:w-[25%] w-[100%] space-y-5 p-6">
                            <div className="h-10 w-10 rounded-full bg-[#FFF2F2] flex items-center justify-center"> <FaHashtag color="#DB353A" /></div>
                            <p className="text-[#B0B0B0] text-[10px] md:text-base">Account number</p>
                            <p className="text-[#303030] text-[10px] md:text-[16px]">{accnumber}</p>
                        </div>
                        <div className="bg-white rounded-2xl h-[180px] md:h-[200px] md:w-[25%] w-[100%] space-y-5 p-6">
                            <div className="h-10 w-10 rounded-full bg-[#FFF2F2] flex items-center justify-center"> <FaRegMoneyBill1 color="#DB353A" /></div>
                            <p className="text-[#B0B0B0] text-[12px] md:text-base">Cumulative inflows</p>
                            {AccByaccNumStatus === 'pending' ? (
                                <p className="text-[#303030] text-[10px] md:text-[16px]"><Skeleton /></p>
                            ) : (
                                <p className="text-[#303030] text-[10px] md:text-[16px]">{AccCumulativeData?.data?.totalInflows === null ? 0 : AccCumulativeData?.data?.totalInflows}</p>
                            )}
                        </div>
                    </div>
                </div>


            </div>
            <div>
                {/* table */}
                <div className='md:mt-4'>
                    <div className="bg-[#ffffff] rounded-2xl  w-[95%] md:w-[100%] md:h-[90vh] h-auto flex flex-col mb-6 md:mb-0">
                        <p className='font-bold text-base'>Transaction history</p>
                        {AccByaccNumStatus === 'pending' ? <BigBtnLoading /> : <div>
                            <div className='mt-4 flex justify-between'>
                                {/* <DateRangeInput
                                ref={dateRangeRef}
                                startDate={dateRange.startDate}
                                endDate={dateRange.endDate}
                                onChange={handleDateChange}
                                label=""
                                labelStyle="text-sm font-semibold text-gray-600 font-bold"
                                inputContainerStyle=""
                            /> */}
                                <div className='w-40 mb-4'>
                                    <Button onClick={handleExport} buttonStyle='bg-[#D7161B] cursor-pointer w-[100%] p-3 rounded-lg text-sm text-white' label='Export All' />
                                </div>
                            </div>
                            <div className='pt-4'>
                                <div className="relative overflow-x-auto sm:rounded-lg">
                                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                        <TableHeader columns={tableColumns} hasCheckbox={true} />
                                        <TransactionTable tableData={AccByaccNumData.data?.transactions} hasCheckbox={true} checked={checked} />
                                    </table>
                                </div>
                            </div>
                        </div>}

                    </div>
                </div>
                {/* Empty state */}
                {/* <div className='md:mt-4'>
                    <div className="bg-[#ffffff] rounded-2xl p-10 w-[95%] md:w-[100%] md:h-[20vh] h-auto flex flex-col mb-6 md:mb-0">
                        <div className=" flex items-center justify-center">
                            <EmptyState title="No virtual accounts generated" text="Recent virtual accounts generated will show up here" bgColor="white" />
                        </div>
                    </div>
                </div> */}
            </div>

        </div>
    )
}

export default PartnerAccGenDetail