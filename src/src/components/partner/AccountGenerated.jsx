import EmptyState from '../common/EmptyState'
import React, { useState } from 'react';
import activeUser from '../../assets/activeUser.svg';
import arrowDown from '../../assets/arrowDown.svg';
import wallet from '../../assets/wallet.svg';
import { useNavigate } from 'react-router-dom';
import AccountGeneratedCard from './AccountGeneratedCard';
import { useSelector } from 'react-redux';
import BigBtnLoading from '../../helper/BigBtnLoading';
import moment from 'moment';

const AccountGenerated = ({ data }) => {
    const [showActiveDropdown, setShowActiveDropdown] = useState(false);
    const { isLoading } = useSelector(
        (store) => store.admin
    );
    const accounts = data?.Items
    const navigate = useNavigate();


    // const accountList = Object.keys(data.Item).map(key => ({
    //     title: key,
    //     desc: data[key],
    // }));

    // console.log({ data })

    if (data?.Items?.length === 0) {
        return (
            <div>
                <div className='md:mt-4'>
                    <div className="bg-[#ffffff] rounded-2xl p-10 w-[95%] md:w-[100%] md:h-[90vh] h-auto flex flex-col mb-6 md:mb-0">
                        <div className=" flex items-center justify-center">
                            <EmptyState title="No Embedly Virtual accounts generated" text="Recent Embedly  Virtualaccounts generated will show up here" bgColor="white" />
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (isLoading) {
        return <BigBtnLoading />;
    }
    return (
        <>

            {/* table */}
            <section className='w-[100%] my-4 items-center px-5 md:px-10'>
                <div className='flex justify-between items-center w-[100%]'>
                    <div>
                        <p className='text-[#B0B0B0] text-sm'>Accounts generated</p>
                        <p className='font-bold mt-2 text-lg'>{data?.TotalCount}</p>
                    </div>

                    <div className='bg-[#FAFAFA] relative flex px-9 py-2'>
                        <img src={activeUser} alt="active-user" className='' />
                        <p className='text-[#DB353A] mx-2'>Active</p>
                        <img src={arrowDown} alt="arrow-down" className='cursor-pointer' onClick={() => setShowActiveDropdown(!showActiveDropdown)} />

                        {showActiveDropdown && <div id='activeDropdown' className='absolute bg-[#FAFAFA] border border-[#DB353A] rounded-md top-12 left-0'>
                            <div className='relative flex px-12 py-2 cursor-pointer mt-2'>
                                <img src={activeUser} alt="active-user" className='' />
                                <p className='text-[#DB353A] mx-2'>Active</p>
                            </div>

                            <div className='relative flex px-12 py-2 cursor-pointer mt-2'>
                                <img src={activeUser} alt="active-user" className='' />
                                <p className='text mx-2'>Pending</p>
                            </div>

                            <div className='relative flex px-12 py-2 cursor-pointer mt-2'>
                                <img src={activeUser} alt="active-user" className='fill-black' />
                                <p className='mx-2'>Disabled</p>
                            </div>
                        </div>}
                    </div>

                </div>

                <div className='flex flex-wrap justify-between mt-5 items-center w-[100%]'>
                    {/* moment().format('MMMM Do YYYY, h:mm:ss a'); */}
                    {accounts.map((acc, index) => {
                        let data = {
                            id: acc.Id,
                            title: acc.Name,
                            img: wallet,
                            date: moment(acc.DateAdded).format('YYYY - MM, h:mm:ss'),
                            action: () => navigate(`/partners/account/${acc.Id}/${acc.Name}/${acc.AccountNumber}`)
                        }

                        // console.log({ acc })
                        return <AccountGeneratedCard data={data} key={index} />
                    })}

                </div>
            </section>
        </>


    )
}

export default AccountGenerated