import React from 'react'
import PropTypes from "prop-types";
import ProfileCard from './ProfileCard';
import { FaHashtag, FaRegMoneyBill1 } from "react-icons/fa6";

const UserDetails = ({ data }) => {
    const profileAccount = Object.keys(data).map(key => ({
        title: key,
        desc: data[key],
    }));

    // console.log(profileAccount)
    return (
        <div className='bg-[#FAFAFA] w-[100%] rounded-lg p-6 cursor-pointer'>

            <p className='font-semibold '>Profile details</p>

            <div className='flex flex-wrap items-center w-[100%] bg-[#FAFAFA]'>
                {profileAccount.map((data, index) => {
                    return <ProfileCard data={data} key={index} />
                })}
            </div>

        </div>
    )
}
UserDetails.propTypes = {
    data: PropTypes.object.isRequired,
    viewAction: PropTypes.func,
};

export default UserDetails