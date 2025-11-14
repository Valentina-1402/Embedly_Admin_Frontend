import React from 'react'
import PropTypes from "prop-types"; // Fixed import

const AccountGeneratedCard = ({ data }) => {
    const { img, title, date, action, width } = data;
    // console.log(data.title);
    return (
        <div className='flex mt-3 items-center bg-[#FAFAFA] hover:bg-[#FAFAFA] hover:rounded-lg md:bg-[transparent] justify-center w-[100%] md:w-[40%] lg:w-[32%]  py-6 cursor-pointer' onClick={action} style={{ width }}>
            <div className="bg-[#FAFAFA] md:p-5 mr-6 rounded-lg">
                <img src={img} alt="" />
            </div>

            <div>
                <p className="font-semibold text-sm">{title}</p>
                <p className="text-[#B0B0B0] text-xs mt-1">
                    Generated on {date}
                </p>
            </div>

        </div>
    )
}
AccountGeneratedCard.propTypes = {
    data: PropTypes.object.isRequired,
};

export default AccountGeneratedCard