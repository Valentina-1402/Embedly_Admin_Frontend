import React, { useState } from 'react'
import { FaRegMoneyBill1 } from "react-icons/fa6";
import { BsPersonRolodex, BsBuildingFillAdd, BsFillPersonFill } from "react-icons/bs";
import { FaArrowTrendUp, FaArrowTrendDown, } from "react-icons/fa6";
import { GoPlus } from "react-icons/go";
import { PiFolderUserFill } from "react-icons/pi";

const Overview = ({ data }) => {

    return (
        <div className="md:mt-4 md:flex space-x-5 w-[100%] flex flex-col md:flex-row items-center">
            <div className="bg-[#FAFAFA] rounded-2xl p-10 w-[100%] md:h-[415px] h-auto flex flex-col space-y-10 mb-6 md:mb-0">
                <div>
                    <p className="font-bold md:text-base text-[14px]">Overview</p>
                    <p className="text-[10px] md:text-[14px] text-[#B0B0B0]">Welcome to Embedly Virtual Admin Dashboard Portal. Below are some relevant metrics for your review</p>
                </div>

                <div className="md:flex justify-between md:justify-normal md:space-x-4 space-y-3 md:space-y-0">
                    <div className="bg-white rounded-2xl h-[230px] md:h-[250px] md:w-[24%] w-[100%] space-y-5 p-6">
                        <div className="h-10 w-10 rounded-full bg-[#FFF2F2] flex items-center justify-center"><BsFillPersonFill color="#DB353A" /></div>
                        <p className="text-[#B0B0B0] text-[12px] md:text-base ">Total Users</p>
                        <p className="text-[#303030] text-[16px] md:text-[16px]">{data?.TotalUsers}</p>
                        {/* <p className='flex text-[#679659] items-center bg-[#FAFAFA] p-3 w-[40%] rounded-lg justify-center text-[12px] md:text-base'><FaArrowTrendUp color='#679659' /> <GoPlus color='#679659' /> <span>10%</span></p> */}
                    </div>
                    <div className="bg-white rounded-2xl h-[230px] md:h-[250px] md:w-[24%] w-[100%] space-y-5 p-6">
                        <div className="h-10 w-10 rounded-full bg-[#FFF2F2] flex items-center justify-center"> <BsFillPersonFill color="#DB353A" /></div>
                        <p className="text-[#B0B0B0] text-[12px] md:text-base">Active users</p>
                        <p className="text-[#303030] text-[16px] md:text-[16px]">{data?.ActiveUsers}</p>
                        {/* <p className='flex text-[#DB353A] items-center bg-[#FAFAFA] p-3 w-[40%] rounded-lg justify-center text-[12px] md:text-base'><FaArrowTrendDown color='#DB353A' /> <GoPlus color='#DB353A' /> <span>5%</span></p> */}
                    </div>
                    <div className="bg-white rounded-2xl h-[230px] md:h-[250px] md:w-[24%] w-[100%] space-y-5 p-6">
                        <div className="h-10 w-10 rounded-full bg-[#FFF2F2] flex items-center justify-center"> <FaRegMoneyBill1 color="#DB353A" /></div>
                        <p className="text-[#B0B0B0] text-[12px] md:text-base">Total inflows</p>
                        <p className="text-[#303030] text-[16px] md:text-[16px]">{data?.TotalInflows}</p>
                        {/* <p className='flex text-[#679659] items-center bg-[#FAFAFA] p-3 w-[40%] rounded-lg justify-center text-[12px] md:text-base'><FaArrowTrendUp color='#679659' /> <GoPlus color='#679659' /> <span>10%</span></p> */}
                    </div>
                    <div className="bg-white rounded-2xl h-[230px] md:h-[250px] md:w-[24%] w-[100%] space-y-5 p-6">
                        <div className="h-10 w-10 rounded-full bg-[#FFF2F2] flex items-center justify-center"> <PiFolderUserFill color="#DB353A" /></div>
                        <p className="text-[#B0B0B0] text-[12px] md:text-base">Accounts generated</p>
                        <p className="text-[#303030] text-[16px] md:text-[16px]">{data?.AccountGenerated}</p>
                        {/* <p className='flex text-[#679659] items-center bg-[#FAFAFA] p-3 w-[40%] rounded-lg justify-center text-[12px] md:text-base'><FaArrowTrendUp color='#679659' /> <GoPlus color='#679659' /> <span>10%</span></p> */}
                    </div>
                </div>
            </div>


        </div>
    )
}

export default Overview