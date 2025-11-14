import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { toggleProfileTab } from '../../features/profileTab/profileTabSlice';
import { RxCross2 } from 'react-icons/rx';
import { useLocation } from 'react-router-dom';
import { FaBuildingCircleCheck } from "react-icons/fa6";
import { PiUpload } from "react-icons/pi";
import { CorporateDetails, UploadedDocuments, AssignedPrefix } from '../../components';
import { getAttachments } from "../../features/requests/requestSlice";


const Pending = () => {

    const dispatch = useDispatch();
    const { currentProfileTab } = useSelector((store) => store.profileTab);
    const { attachments, activeRequest } = useSelector((store) => store.requests);


    const { state } = useLocation();
    const request = state?.request;

    useEffect(()=>{
        dispatch(getAttachments(request?.AccountUserId || activeRequest?.AccountUserId));
    }, [])

    const handleProceed = () => {
        dispatch(toggleProfileTab(currentProfileTab >= 3 ? 1 : currentProfileTab + 1))
    };

    const handleReject = () => {
        setShowRejectModal(true);
    };


    return (
        <div className='w-[100%] py-5 px-3 md:px-10'>
            <div className='bg-[#FAFAFA] px-10 py-5 w-fit'>
                <p className=' text-sm font-semibold'>Reason: {activeRequest.Reason} </p>
            </div>

            <div className="flex flex-wrap justify-around md:justify-start w-[100%] items-center mt-8">
                <div className={currentProfileTab === 1 ? 'flex items-center px-10 text-sm font-semibold cursor-pointer border-b-2 text-[#DB353A] border-[#DB353A]' : 'flex items-center px-10 text-sm text-[#B0B0B0] font-semibold cursor-pointer'} onClick={() => dispatch(toggleProfileTab(1))}>
                    <FaBuildingCircleCheck className='mr-2'/>
                    <p>Corporate information</p>
                </div>

                <div className={currentProfileTab === 2 ? 'flex items-center px-10 text-sm font-semibold cursor-pointer border-b-2 text-[#DB353A] border-[#DB353A]' : 'flex items-center px-10 text-sm text-[#B0B0B0] font-semibold cursor-pointer'} onClick={() => dispatch(toggleProfileTab(2))}>
                    <PiUpload className='mr-2'/>
                    <p>Uploaded documents</p>
                </div>
            </div>

            <div className='w-[100%] rounded-2xl p-2 md:p-5'>
                {currentProfileTab === 1 ? <CorporateDetails data={request || activeRequest} /> : currentProfileTab === 2 ? <UploadedDocuments data={attachments} /> : <AssignedPrefix data={request || activeRequest} />}
            </div>
        </div>
    )
}

export default Pending