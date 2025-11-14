import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { AdminTable } from '../../components';
import { toggleProfileTab } from '../../features/profileTab/profileTabSlice';
import { FaTriangleExclamation } from "react-icons/fa6";
import { MdOutlineClearAll } from "react-icons/md";
import { RiLightbulbFill } from "react-icons/ri";
import { useNavigate } from 'react-router-dom';
import { setActiveRequest, getPendingRequests } from "../../features/requests/requestSlice";


const Pending = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { currentProfileTab } = useSelector((store) => store.profileTab);
    const [ pagination, setPagination ] = useState({ pageIndex:1, pageSize:10 });
    const tableColumns = ['Business name', 'Email address', 'Request date', 'Status', 'Action'];
    const { pendingRequests, pendingCounts } = useSelector((store) => store.requests);
    const { userData } = useSelector((store) => store.auth);
    const [requests, setRequests] = useState(pendingRequests);



    const handleTreatRequest = (request) => {
        dispatch(setActiveRequest(request));
        navigate(`treat/${request.BusinessName}`, { state: { request: request } });
    };

    useEffect(()=>{
        dispatch(getPendingRequests({pagination, userData}));
    }, [])

    useEffect(()=>{
        let now = + new Date();
        // console.log({now})
        let newRequests;
        switch (currentProfileTab) {
            case 1:
                newRequests = pendingRequests;
                break;
            case 2:
                newRequests = pendingRequests.filter((req,index)=>{
                    // console.log(now - Date.parse(req.RequestDate))
                    return now - Date.parse(req.RequestDate) > 86400000;
                });
                break;
            case 3:
                newRequests = pendingRequests.filter((req,index)=>{
                    return now - Date.parse(req.RequestDate) < 86400000;
                });;
                break;        
            default:
                break;
        }
        // console.log({newRequests});
        setRequests(newRequests);
    }, [currentProfileTab, pendingRequests])

    return (
        <div className='p-5'>
            <div className="flex flex-wrap justify-around md:justify-start w-[100%] items-center my-8">
                <div className={currentProfileTab === 1 ? 'flex items-center px-10 text-sm font-semibold cursor-pointer border-b-2 text-[#DB353A] border-[#DB353A]' : 'flex items-center px-10 text-sm text-[#B0B0B0] font-semibold cursor-pointer'} onClick={() => dispatch(toggleProfileTab(1))}>
                    <MdOutlineClearAll className='mr-2' />
                    <p>All</p>
                </div>

                <div className={currentProfileTab === 2 ? 'flex items-center px-10 text-sm font-semibold cursor-pointer border-b-2 text-[#DB353A] border-[#DB353A]' : 'flex items-center px-10 text-sm text-[#B0B0B0] font-semibold cursor-pointer'} onClick={() => dispatch(toggleProfileTab(2))}>
                    <FaTriangleExclamation className='mr-2' />
                    <p>Critical</p>
                </div>

                <div className={currentProfileTab === 3 ? 'flex items-center px-10 my-3 md:my-0 text-sm font-semibold cursor-pointer border-b-2 text-[#DB353A] border-[#DB353A]' : 'flex items-center px-10 my-3 md:my-0 text-sm text-[#B0B0B0] font-semibold cursor-pointer'} onClick={() => dispatch(toggleProfileTab(3))}>
                    <RiLightbulbFill className='mr-2' />
                    <p>Noncritical</p>
                </div>
            </div>

            <hr />
            <p className='pt-4 pb-4 font-bold'>Total request: {pendingCounts}</p>
            <hr />
            <div className=''>
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                    <AdminTable
                        tableHead={tableColumns}
                        tableData={requests}
                        expectedKeys={['BusinessName', 'EmailAddress', 'RequestDate', 'Status']}
                        actions={[{ action: handleTreatRequest, name: 'Treat' }]}
                    />
                    {requests.length === 0 && <p className="text-center font-bold">No Requests</p>}
                </div>
            </div>
        </div>
    )
}

export default Pending