import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { toggleProfileTab } from '../../features/profileTab/profileTabSlice';
import { FaCheck } from "react-icons/fa";
import { RxCross2 } from 'react-icons/rx';
import { treatingStages } from '../../features/data';
import { useNavigate, useLocation } from 'react-router-dom';
import { CorporateDetails, UploadedDocuments, AssignedPrefix, InputModal, Modal } from '../../components';
import { getAttachments, createPrefix, approveRequest, rejectRequest, resetSubmitStatus } from "../../features/requests/requestSlice";
import { toast } from 'react-toastify';

const Pending = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { currentProfileTab } = useSelector((store) => store.profileTab);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showRejectSuccessModal, setShowRejectSuccessModal] = useState(false);
    const [showTokenModal, setShowTokenModal] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const [token, setToken] = useState('');
    const { attachments, activeRequest, prefix, submitStatus, errorMessage, isLoading } = useSelector((store) => store.requests);
    const [accountNumber, setAccountNumber] = useState('');
    const { state } = useLocation();
    const request = state?.request;
    const { userData } = useSelector((store) => store.auth);

    const handleProceed = () => {
        dispatch(toggleProfileTab(currentProfileTab >= 3 ? 1 : currentProfileTab + 1))
    };

    const handleReject = () => {
        setShowRejectModal(true);
    };

    useEffect(() => {
        dispatch(getAttachments(request?.AccountUserId || activeRequest?.AccountUserId));
        // dispatch(createPrefix(request?.AccountUserId || activeRequest?.AccountUserId));
    }, [])

    useEffect(() => {
        if (submitStatus && submitStatus === 'Request submitted successfully') {
            setShowTokenModal(false); setShowSuccessModal(true);
            dispatch(resetSubmitStatus());
        } else if (submitStatus && submitStatus === 'Request rejected successfully') {
            setShowRejectModal(false); setShowRejectSuccessModal(true);
            dispatch(resetSubmitStatus());
        } else {
            toast.error(errorMessage)
            dispatch(resetSubmitStatus());
        }
    }, [submitStatus])

    const handleSubmit = (status) => {
        if (status === 1) {
            if (!token) {
                toast.error('One token is required to approve a request!!');
                return;
            }
            let payload = {
                "accountUserId": request?.AccountUserId || activeRequest?.AccountUserId,
                // "prefix": prefix,
                "accountNumber": accountNumber,
                "token": token,
            };

            if (userData?.IsApprover) {
                payload = {
                    "accountUserId": request?.AccountUserId || activeRequest?.AccountUserId,
                    "token": token,
                }
            }

            dispatch(approveRequest({payload, userData}));
        } else {
            if (!rejectReason) {
                toast.error('Rejection reason is required!');
                return;
            }
            let payload = {
                "accountUserId": request?.AccountUserId || activeRequest?.AccountUserId,
                "reasonForRejection": rejectReason,
            }
            dispatch(rejectRequest({payload, userData}));
        }

    }

    const handleRejectReason = (value) => {
        // console.log(value)
        setRejectReason(value)
    }

    const handleToken = (value) => {
        // console.log(value)
        var regex = /^[0-9]+$/;
        if (!regex.test(value)) {
            // toast.error('Phone number should contain only digits (0-9).');
            event.preventDefault(); // Prevent form submission
            return;
        }
        setToken(value)
    }

    return (
        <div className='w-[100%] py-5 px-3 md:px-10'>
            <p className='text-center text-sm font-bold'>Awaiting approval</p>
            <p className='text-center text-sm'>Kindly review and approve the profile of this corporate entity.</p>

            <div className="flex flex-wrap justify-center w-[100%] items-center my-8">
                {treatingStages.map((stage, index) => {
                    let number = index + 1;
                    return <div key={index} className={currentProfileTab === number ? 'flex items-center px-1 text-sm font-light cursor-pointer text-[#000000] mt-2' : 'flex items-center px-1 text-sm text-[#CAC2C3] font-light cursor-pointer mt-2'} onClick={() => dispatch(toggleProfileTab(number))}>
                        <div className={currentProfileTab === number ? 'bg-[#000000] text-[#FFFFFF] w-[20px] h-[20px] rounded-full flex items-center justify-center p-0 mr-2' : currentProfileTab > number ? 'bg-[#7ebd57] text-[#FFFFFF] w-[20px] h-[20px] rounded-full flex items-center justify-center p-0 mr-2' : 'bg-[#CAC2C3] text-[#FFFFFF] w-[20px] h-[20px] rounded-full flex items-center justify-center p-0 mr-2'}>
                            <p className='m-0 p-0'>{currentProfileTab > number ? <FaCheck /> : number}</p>
                        </div>
                        <p>{stage} <br /> {currentProfileTab > number && <span className='text-[#DB353A] underline'>View</span>}</p>

                        <hr className={number !== 3 ? 'w-[20px] ml-2 hidden sm:block' : null} />
                    </div>
                })
                }
            </div>

            <div className='w-[100%] rounded-2xl p-2 md:p-5'>
                {currentProfileTab === 1 ? <CorporateDetails data={request || activeRequest} /> : currentProfileTab === 2 ? <UploadedDocuments data={attachments} /> : <AssignedPrefix data={request || activeRequest} prefix={activeRequest?.Prefix || prefix} accountNumber={activeRequest?.SterlingAccountNumber || accountNumber} handleAccount={(e) => setAccountNumber(e.target.value)} />}
            </div>

            <div className='flex mt-5 justify-center items-center'>
                {currentProfileTab !== 3 &&
                    <button className='bg-transparent cursor-pointer flex items-center p-3 rounded text-[#D7161B] text-xs mr-3' onClick={handleReject}>
                        <RxCross2 className='mr-2 mt-1' /> Reject
                    </button>
                }

                {currentProfileTab !== 3 ?
                    <button className='bg-[#D7161B] h-fit cursor-pointer flex items-center px-10 py-1 rounded text-xs text-white' onClick={handleProceed}>
                        Proceed
                    </button>
                    :
                    <button className='bg-[#D7161B] w-[70%] h-fit cursor-pointer flex justify-center px-10 py-2 rounded text-xs text-white' onClick={() => !activeRequest?.SterlingAccountNumber ? toast.error('Sterling account number is required!') : setShowTokenModal(true)}>
                        Submit
                    </button>
                }
            </div>

            <InputModal
                inputType='textArea'
                title='Reject Profile'
                desc='Kindly state your reason in the comment box below'
                placeholder='--Enter your reason here--'
                value={rejectReason}
                inputHandler={handleRejectReason}
                isLoading={isLoading}
                actions={[
                    {
                        text: 'Cancel',
                        action: () => { setShowRejectModal(false); }
                    },
                    {
                        text: 'Submit',
                        action: () => { handleSubmit(-1) }
                    },
                ]}
                show={showRejectModal}
            />

            <Modal
                state='success'
                title='Profile rejected successfully'
                desc='The corporate has been notified accordingly'
                actions={[
                    {
                        text: 'Okay',
                        action: () => { setShowRejectSuccessModal(false); navigate('/pending') }
                    },
                ]}
                show={showRejectSuccessModal}
            />

            <Modal
                state='success'
                title='Request submitted successfully'
                desc='The request has been approved successfully'
                actions={[
                    {
                        text: 'Okay',
                        action: () => { setShowSuccessModal(false); navigate('/pending'); location.reload(); }
                    },
                ]}
                show={showSuccessModal}
            />

            <InputModal
                inputType='text'
                title='Confirm submission'
                desc='Enter your oneToken to continue'
                placeholder='Enter token'
                value={token}
                inputHandler={handleToken}
                isLoading={isLoading}
                actions={[
                    {
                        text: 'Cancel',
                        action: () => { setShowTokenModal(false); }
                    },
                    {
                        text: 'Confirm',
                        action: () => { handleSubmit(1) }
                    },
                ]}
                show={showTokenModal}
            />
        </div>
    )
}

export default Pending