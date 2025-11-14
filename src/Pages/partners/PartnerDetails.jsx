import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from 'react-router-dom';
import { AccountGenerated, UserDetails } from '../../components';
import { toggleProfileTab } from '../../features/profileTab/profileTabSlice';
import { CgProfile } from "react-icons/cg";
import { RiProfileLine } from "react-icons/ri";
import { IoSettingsOutline } from "react-icons/io5";
import { toggleLogoutModal } from '../../features/auth/authSlice';
import BigBtnLoading from '../../helper/BigBtnLoading';
import { singlePartnerAccGen, singlePartnerDetail } from '../../features/admin/adminSlice';

const PartnerDetails = () => {
    const actions = [...Array(3).keys()];
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { id } = useParams()
    const { currentProfileTab } = useSelector((store) => store.profileTab);
    const { showLogOutModal } = useSelector((store) => store.auth);
    const { isLoading, loginStatus, errorMessage, singlePartnerDetailData, singlePartnerDetailDataStatus, singlePartnerAccGenData } = useSelector(
        (store) => store.admin
    );

    const logout = () => {
        navigate('/');
    }
    const data = id
    // console.log({ id })

    useEffect(() => {
        dispatch(singlePartnerDetail(data))
        dispatch(singlePartnerAccGen(data))
    }, [])

    if (isLoading) {
        return <BigBtnLoading />;
    }



    return (
        <>
            <section className='w-[100%] my-4 items-center px-5 md:px-10'>

                <div className="flex flex-wrap justify-around md:justify-start w-[100%] items-center mt-8 ">
                    <div className={currentProfileTab === 1 ? 'flex items-center px-10 text-sm font-semibold cursor-pointer p-2 border-b-2 text-[#DB353A] border-[#DB353A]' : 'flex items-center px-10 text-sm text-[#B0B0B0] font-semibold cursor-pointer'} onClick={() => dispatch(toggleProfileTab(1))}>
                        <CgProfile className='mr-2' />
                        <p>User details</p>
                    </div>

                    <div className={currentProfileTab === 2 ? 'flex items-center px-10 text-sm font-semibold cursor-pointer p-2 border-b-2 text-[#DB353A] border-[#DB353A]' : 'flex items-center px-10 text-sm text-[#B0B0B0] font-semibold cursor-pointer'} onClick={() => dispatch(toggleProfileTab(2))}>
                        <RiProfileLine className='mr-2' />
                        <p>Accounts generated</p>
                    </div>
                </div>

                <div className='w-[100%] rounded-lg p-2 md:p-5 mt-8'>
                    {currentProfileTab === 1 ? <UserDetails data={singlePartnerDetailData} /> : currentProfileTab === 2 ? <AccountGenerated data={singlePartnerAccGenData} /> : null}
                </div>

            </section>

        </>

    )
}

export default PartnerDetails