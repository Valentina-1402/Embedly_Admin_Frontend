import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { AdminTable } from '../../components';
import { toggleProfileTab } from '../../features/profileTab/profileTabSlice';
import { FaCircleCheck } from "react-icons/fa6";
import { MdOutlineClearAll } from "react-icons/md";
import { HiDotsCircleHorizontal } from "react-icons/hi";
import { useNavigate } from 'react-router-dom';
import { setActiveRequest, getApprovedRequests } from "../../features/requests/requestSlice";


const Approvals = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { currentProfileTab } = useSelector((store) => store.profileTab);
    const { userData } = useSelector((store) => store.auth);
    const tableColumns = userData?.IsInitiator ? ['Business name', 'Email address', 'Approval date', 'Approval status', 'Action'] : ['Business name', 'Email address', 'Approval date', 'Assigned Prefix', 'Action'];
    const [ pagination, setPagination ] = useState({ pageIndex:1, pageSize:10 });
    const { approvedRequests, approvedCounts } = useSelector((store) => store.requests);
    const [requests, setRequests] = useState(approvedRequests);


    useEffect(()=>{
        dispatch(getApprovedRequests(pagination));
    }, [])

    const handleTreatRequest = (request) => {
        dispatch(setActiveRequest(request));
        navigate(`view/${request.BusinessName}`, { state: { request: request } });
    };

    useEffect(()=>{
        let newRequests;
        switch (currentProfileTab) {
            case 1:
                newRequests = approvedRequests;
                break;
            case 2:
                newRequests = approvedRequests.filter((req,index)=>{
                    return req.ApproverConfirmation === false;
                });
                break;
            case 3:
                newRequests = approvedRequests.filter((req,index)=>{
                    return req.ApproverConfirmation === true;
                });;
                break;        
            default:
                break;
        }
        setRequests(newRequests);
    }, [currentProfileTab, approvedRequests])

    return (
        <div className='p-5'>
            {userData?.IsInitiator && <div className="flex flex-wrap justify-around md:justify-start w-[100%] items-center my-8">
                <div className={currentProfileTab === 1 ? 'flex items-center px-10 text-sm font-semibold cursor-pointer border-b-2 text-[#DB353A] border-[#DB353A]' : 'flex items-center px-10 text-sm text-[#B0B0B0] font-semibold cursor-pointer'} onClick={() => dispatch(toggleProfileTab(1))}>
                    <MdOutlineClearAll className='mr-2' />
                    <p>All</p>
                </div>

                <div className={currentProfileTab === 2 ? 'flex items-center px-10 text-sm font-semibold cursor-pointer border-b-2 text-[#DB353A] border-[#DB353A]' : 'flex items-center px-10 text-sm text-[#B0B0B0] font-semibold cursor-pointer'} onClick={() => dispatch(toggleProfileTab(2))}>
                    <HiDotsCircleHorizontal className='mr-2' />
                    <p>Awaiting confirmation</p>
                </div>

                <div className={currentProfileTab === 3 ? 'flex items-center px-10 my-3 md:my-0 text-sm font-semibold cursor-pointer border-b-2 text-[#DB353A] border-[#DB353A]' : 'flex items-center px-10 my-3 md:my-0 text-sm text-[#B0B0B0] font-semibold cursor-pointer'} onClick={() => dispatch(toggleProfileTab(3))}>
                    <FaCircleCheck className='mr-2' />
                    <p>Confirmed</p>
                </div>
            </div>}

            <hr />
            <p className='pt-4 pb-4 font-bold'>Total request: {approvedCounts}</p>
            <hr />
            <div className=''>
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                    <AdminTable
                        tableHead={tableColumns}
                        tableData={requests}
                        expectedKeys={userData?.IsInitiator ? ['BusinessName', 'EmailAddress', 'ApprovalDate', 'ApproverConfirmation']: ['BusinessName', 'EmailAddress', 'ApprovalDate', 'AssignedPrefix']}
                        actions={[{ action: handleTreatRequest, name: 'View' }]}
                    />
                    {requests.length === 0 && <p className="text-center font-bold">No Requests</p>}
                </div>
            </div>
        </div>
    )
}

export default Approvals