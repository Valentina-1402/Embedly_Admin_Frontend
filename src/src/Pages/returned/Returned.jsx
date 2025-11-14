import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { AdminTable } from '../../components';
import { useNavigate } from 'react-router-dom';
import { setActiveRequest, getReturnedRequests } from "../../features/requests/requestSlice";


const Returned = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const tableColumns = ['Business name', 'Email address', 'Return date', 'Reason', 'Action'];
    const [ pagination, setPagination ] = useState({ pageIndex:1, pageSize:10 });
    const { returnedRequests, returnedCounts } = useSelector((store) => store.requests);
    const [requests, setRequests] = useState(returnedRequests);

    useEffect(()=>{
        dispatch(getReturnedRequests(pagination));
    }, [])

    const handleTreatRequest = (request) => {
        dispatch(setActiveRequest(request));
        navigate(`view/${request.BusinessName}`, { state: { request: request } });
    };


    useEffect(()=>{
        // const approvedRequests = allRequests.filter((req,index)=>{
        //     return req.approvalStatus === -1;
        // });
        setRequests(returnedRequests);
    }, [returnedRequests])

    return (
        <div className='p-5'>
            <hr />
            <p className='pt-4 pb-4 font-bold'>Total requests: {returnedCounts}</p>
            <hr />
            <div className=''>
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                    <AdminTable
                        tableHead={tableColumns}
                        tableData={requests}
                        expectedKeys={['BusinessName', 'EmailAddress', 'ReturnedDate', 'Reason']}
                        actions={[{ action: handleTreatRequest, name: 'View' }]}
                    />
                    {requests.length === 0 && <p className="text-center font-bold">No Requests</p>}
                </div>
            </div>
        </div>
    )
}

export default Returned