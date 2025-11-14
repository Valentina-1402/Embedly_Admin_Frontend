import React from 'react';
import PropTypes from 'prop-types';
import { FaHashtag, FaRegMoneyBill1 } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import { SlCalender } from "react-icons/sl";
import { BsFillPersonFill, BsBuildingFillAdd } from "react-icons/bs";
import { RiUserSettingsFill } from "react-icons/ri";
import { PiFolderUserFill } from "react-icons/pi";

const ProfileCard = ({ data, viewAction }) => {
    const { img, title, desc } = data;

    // Determine which icon component to render based on the title property
    const renderIcon = () => {
        if (title === 'AccountNumber') {
            return <FaHashtag color="#DB353A" />;
        } else if (title === 'BusinessName') {
            return <BsFillPersonFill color="#DB353A" />;
        } else if (title === 'EmailAddress') {
            return <IoMdMail color="#DB353A" />;
        } else if (title === 'OnboardingDate') {
            return <SlCalender color="#DB353A" />;
        } else if (title === 'AssignedPrefix') {
            return <RiUserSettingsFill color="#DB353A" />;
        } else if (title === 'AccountGenerated') {
            return <PiFolderUserFill color="#DB353A" />;
        } else if (title === 'BranchAdded') {
            return <BsBuildingFillAdd color="#DB353A" />;
        }
        // Add more conditions for other icon types if needed
        return null; // Return null if no matching icon type is found
    };

    return (
        <div className='mt-3 mr-4 bg-[#FFFFFF] w-[100%] md:w-[48%] lg:w-[25%] rounded-lg px-6 py-5 cursor-pointer '>
            <div className="bg-[#FAFAFA] p-3 w-fit mr-6">
                {renderIcon()} {/* Render the appropriate icon */}
            </div>

            <div className='mt-2'>
                <p className="text-[#B0B0B0] text-xs mt-1">
                    {title}
                </p>
                <p className="font-semibold text-sm mt-2">{desc || 0}</p>
            </div>
        </div>
    );
};

ProfileCard.propTypes = {
    data: PropTypes.shape({
        title: PropTypes.string,
        desc: PropTypes.string,
        img: PropTypes.string, // Assuming you're passing a string identifier for the icon type
    }).isRequired,
    viewAction: PropTypes.func,
};

export default ProfileCard;
