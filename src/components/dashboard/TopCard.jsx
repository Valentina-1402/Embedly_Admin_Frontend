import React, { useEffect, useState } from 'react';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Input from '../common/Input';
import { useDispatch, useSelector } from 'react-redux';
import { getAdminSummary } from '../../features/admin/adminSlice';
import BtnLoading from '../../helper/BtnLoading';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const TopCard = () => {
    const [currentItem, setCurrentItem] = useState(0);
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        category: "1",
    });
    const { isLoading, loginStatus, errorMessage, adminUserData, AdminSumDataStatus, AdminSumData, } = useSelector(
        (store) => store.admin
    );

    const nextItem = () => {
        setCurrentItem((prevItem) => (prevItem === AdminSumData.length - 1 ? 0 : prevItem + 1));
    };

    const prevItem = () => {
        setCurrentItem((prevItem) => (prevItem === 0 ? AdminSumData.length - 1 : prevItem - 1));
    };

    const handleChange = (e) => {
        const { value } = e.target;
        setFormData({ category: value }); // Update formData with category
    };

    useEffect(() => {
        // Serialize formData object into a query string
        const params = new URLSearchParams();
        params.append('category', formData.category);

        // Dispatch action with serialized formData
        dispatch(getAdminSummary(params.toString()));
    }, [dispatch, formData.category]);

    const options = [
        { value: '', label: 'Pick a Category' },
        { value: '1', label: 'Total Balance' },
        { value: '2', label: 'Account Generated' },
        { value: '3', label: 'Branches Added' },
        // Add more options as needed
    ];

    console.log(formData);

    return (
        <div className="relative w-[90%] md:w-[49%] bg-[#DB353A] rounded-2xl h-[96%] mx-4">
            {/* Carousel wrapper */}
            <div className='ml-8'>
                <div className='flex items-center mt-3'>
                    <span className='text-[11px] md:text-meduim font-bold text-white w-[50%]'>Top customers by:</span>
                    <Input type="select" inputStyle="rounded-3xl md:py-1 px-2 w-[60%] text-[11px] md:w-[50%]" inputConStyle="w-[100%]" options={options} onChange={handleChange} />
                    {/* {AdminSumDataStatus === 'pending' ? <BtnLoading /> : ""} */}
                </div>

                <div className="flex md:flex-col md:justify-center items-center overflow-hidden rounded-lg md:h-96 h-80 ">

                    {AdminSumData.map((item, index) => (
                        <div
                            key={index}
                            className={`duration-600 ease-in-out bg-white h-[70%] space-y-6 w-[90%] md:w-[60%] rounded-2xl p-4 flex flex-col justify-center ${currentItem === index ? '' : 'hidden'
                                }`}


                            data-carousel-item={currentItem === index ? 'active' : ''}
                        >
                            <div className='flex items-center space-x-4 font-bold'>
                                {AdminSumDataStatus === 'pending' ? (
                                    <>
                                        <Skeleton circle={true} height={40} width={40} />
                                        <Skeleton height={15} width={80} />
                                    </>

                                ) : (
                                    <h1>{item?.AccountName}</h1>
                                )}
                            </div>
                            <p className='font-semibold text-sm'>
                                Prefix: {AdminSumDataStatus === 'pending' ? <Skeleton height={15} width={80} /> : item?.Prefix}
                            </p>


                            <div className='flex justify-between'>
                                <div>
                                    <p className='text-[#B0B0B0] text-[12px]'>Accounts generated</p>
                                    {AdminSumDataStatus === 'pending' ? (
                                        <Skeleton />
                                    ) : (
                                        <div className='font-semibold'>{item?.AccountGenerated}</div>
                                    )}
                                </div>
                                <div>
                                    <p className='text-[#B0B0B0] text-[12px]'>Total balance</p>
                                    {AdminSumDataStatus === 'pending' ? (
                                        <Skeleton />
                                    ) : (
                                        <div className='font-semibold'>{item?.TotalBalance}</div>
                                    )}
                                </div>
                            </div>
                            <div>
                                <p className='text-[#B0B0B0] text-[12px]'>Branches added</p>
                                {AdminSumDataStatus === 'pending' ? (
                                    <Skeleton />
                                ) : (
                                    <div className='font-semibold'>{item?.BranchesAdded}</div>
                                )}
                            </div>

                        </div>
                    ))}
                </div>
            </div>

            {/* Slider controls */}
            <button
                type="button"
                className="absolute top-[50%] start-0 z-30 flex items-center justify-center md:p-2 md:ml-8 ml-2 cursor-pointer group focus:outline-none bg-white rounded-full"
                onClick={prevItem}
                data-carousel-prev
            >
                <IoIosArrowBack color='black' size='20' />
                {/* Previous button content */}
            </button>
            <button
                type="button"
                className="absolute top-[50%] end-0 z-30 flex items-center justify-center md:p-2 md:mr-8 mr-1 cursor-pointer group focus:outline-none bg-white rounded-full"
                onClick={nextItem}
                data-carousel-next
            >
                <IoIosArrowForward color='black' size='20' />
                {/* Next button content */}
            </button>
        </div>
    );
}

export default TopCard;
