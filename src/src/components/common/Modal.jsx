import React, { useState } from 'react';
import Button from './Button';
import { AiOutlineCheck } from 'react-icons/ai'
import { RxCross2 } from 'react-icons/rx';
import { IoCheckmarkOutline } from "react-icons/io5";
import { RiDeleteBin6Fill } from "react-icons/ri";
import success from '../../assets/success.svg'
import Input from './Input';
import BtnLoading from '../../helper/BtnLoading';
import embedlyBGLogo from '../../assets/EmbedlyBG.svg'
import logo from '../../assets/logo.svg'
import moment from 'moment';
// import BtnLoading from '../../helper/BtnLoading'

const Modal = ({ width, state, title, desc, actions, hide, show, options, role, handleEditChange, isLoading, data }) => {
    // const [formData, setFormData] = useState({
    //     Role: "",
    // });
    const hideModal = () => {
        hide
    }

    const bg = {
        backgroundImage: `url(${embedlyBGLogo})`,
    }

    // const handleEditChange = (e) => {
    //     const { name, value } = e.target;
    //     setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
    // };

    // const handleDone = () => {
    //     // Call the callback function with the formData
    //     // actions[0].action(formData);
    //     onFormSubmit(formData); // Pass formData to the parent component

    //     // Close the modal
    //     hideModal();
    // };
    // console.log({ isLoading })
    return (
        show &&
        <div className="fixed w-[100%] h-[100%] bg-[#0000008d] flex items-center justify-center left-0 top-0 z-30" onClick={() => { e => e.stopPropagation(); hide() }}>
            <div className='relative bg-[#fff] rounded-lg flex flex-col items-center py-10 px-4' style={{ border: '1px solid #F0F0F0', width }} onClick={e => e.stopPropagation()}>

                {state === 'success' && <img src={success} alt="success-icon" />}
                {state === 'delete' && <RiDeleteBin6Fill className='text-[#D7161B] ' />}
                <p className='text-sm font-bold'>{title}</p>
                <p className='text-[##606062] text-xs mt-2 text-center md:w-[350px]'>{desc}</p>

                {state === 'submitting' ?
                    <div className='flex mt-5'>
                        <button className='bg-transparent cursor-pointer flex items-center p-3 rounded text-[#D7161B] text-sm mr-3' onClick={actions[0].action}>
                            <RxCross2 className='mr-2 mt-1' /> {actions[0].text}
                        </button>

                        {actions[1] && <button className='bg-[#D7161B] cursor-pointer flex items-center  p-2 rounded text-sm text-white' onClick={actions[1].action}>
                            <AiOutlineCheck className='mr-2 mt-1' />{actions[1].text}
                        </button>}
                    </div> :

                    state === 'success' ?
                        <button className='bg-[#D7161B] cursor-pointer w-[90%] mt-5  p-2 rounded text-sm text-white text-center' onClick={actions[0].action}>
                            {actions[0].text}
                        </button> :
                        ''
                }

                {state === 'modify' &&
                    <div className='flex flex-col mt-5 space-y-2 w-full'>
                        <Input
                            options={options}
                            label="Role"
                            lableStyle="mb-1 font-semibold text-[13px]"
                            type="select"
                            inputStyle="border rounded p-2 "
                            inputConStyle="flex flex-col"
                            name="Role"
                            id="role"
                            value={role}
                            onChange={handleEditChange}
                        />
                        <div className='flex flex-row items-end justify-end'>
                            <button className='bg-transparent cursor-pointer flex items-center p-3 rounded text-[#D7161B] text-sm mr-3' onClick={actions[0].action}>
                                <RxCross2 className='mr-2 mt-1' /> {actions[0].text}
                            </button>
                            <button className='bg-[#D7161B] cursor-pointer flex items-center p-3 rounded text-[#fff] text-sm mr-3' //onClick={() => { hideModal(); }}
                                onClick={actions[1].action}
                            >
                                {isLoading ? <BtnLoading /> : <><IoCheckmarkOutline className='mr-2 mt-1' /> {actions[1].text}</>}
                            </button>
                        </div>
                    </div>
                }

                {state === 'delete' &&
                    <div className='flex flex-col mt-5 space-y-2 w-full'>

                        <div className='flex flex-row items-end justify-center'>
                            <button className='bg-transparent cursor-pointer flex items-center p-3 rounded text-[#D7161B] text-sm mr-3' onClick={actions[0].action}>
                                <RxCross2 className='mr-2 mt-1' /> {actions[0].text}
                            </button>
                            <button className='bg-[#D7161B] cursor-pointer flex items-center p-3 rounded text-[#fff] text-sm mr-3' //onClick={() => { hideModal(); }}
                                onClick={actions[1].action}
                            >
                                {isLoading ? <BtnLoading /> : <><IoCheckmarkOutline className='mr-2 mt-1' /> {actions[1].text}</>}
                            </button>
                        </div>
                    </div >
                    }

                    {state === 'logout' &&
                        <div className='flex flex-col mt-5 space-y-2 w-full'>

                            <div className='flex flex-row items-end justify-center'>
                                <button className='bg-transparent cursor-pointer flex items-center p-3 rounded text-[#D7161B] text-sm mr-3' onClick={actions[0].action}>
                                    <RxCross2 className='mr-2 mt-1' /> {actions[0].text}
                                </button>
                                <button className='bg-[#D7161B] cursor-pointer flex items-center p-3 rounded text-[#fff] text-sm mr-3' //onClick={() => { hideModal(); }}
                                    onClick={actions[1].action}
                                >
                                    {isLoading ? <BtnLoading /> : <><IoCheckmarkOutline className='mr-2 mt-1' /> {actions[1].text}</>}
                                </button>
                            </div>
                        </div >}

                    {state === 'detail' && (
                        <div className='flex flex-col mt-5 space-y-2 w-full'>
                            <div
                                id="select-modal"
                                tabIndex="-1"
                                aria-hidden="true"
                                className="fixed top-0 right-0 bottom-0 left-0 flex items-center justify-center z-50 bg-black bg-opacity-50"
                            >
                                <div className="relative p-4 w-full max-w-md max-h-full" >
                                    {/* Modal content */}
                                    <div className="p-5 relative bg-white rounded-lg shadow dark:bg-gray-700 bg-center bg-no-repeat bg-blend-multiply" style={bg}>
                                        {/* Modal header */}
                                        <div className="flex items-center justify-between p-4 md:p-5 rounded-t dark:border-gray-600">
                                            {/* <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Open positions
                                </h3> */}
                                            <button
                                                // onClick={handleCloseModalDetails}
                                                onClick={actions[1].action}
                                                type="button"
                                                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm h-8 w-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                                            >
                                                <svg
                                                    className="w-3 h-3"
                                                    aria-hidden="true"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 14 14"
                                                >
                                                    <path
                                                        stroke="currentColor"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                                                    />
                                                </svg>
                                                <span className="sr-only">Close modal</span>
                                            </button>
                                        </div>
                                        {/* Modal body */}
                                        <div className="p-4 md:p-5">
                                            <div className='flex items-center space-x-14 font-bold text-[20px] mb-10'>
                                                <img src={logo} alt='' className='h-9 w-9' />
                                                <h3>Payment information</h3>
                                            </div>
                                            {/* Transaction details */}
                                            <div className='space-y-1 mb-5'>
                                                <p className='font-bold text-[16px] mb-5'>Transaction details</p>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Transaction amount</p>
                                                    <p className='text-[#AB0207] '>&#8358;{data?.creditAmount}</p>
                                                </span>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Transaction date</p>
                                                    <p className='text-[#AB0207] '>{moment(data?.transactionDate).format('DD/MM/YYYY')}</p>
                                                </span>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Transaction type</p>
                                                    <p className='text-[#AB0207] '>{data?.transactionType}</p>
                                                </span>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Reference number</p>
                                                    <p className='text-[#AB0207] text-[12px]'>{data?.transactionReference}</p>
                                                </span>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Description</p>
                                                    <p className='text-[#AB0207] '>{data?.narration.toUpperCase()}</p>
                                                </span>
                                            </div>

                                            {/* Sender details */}
                                            <div className='space-y-1 mb-5'>
                                                <p className='font-bold text-[16px] mb-5'>Sender details</p>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Name</p>
                                                    <p className='text-[#AB0207] '>{data?.originatorAccountName}</p>
                                                </span>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Bank</p>
                                                    <p className='text-[#AB0207] '>{data?.senderBankName}</p>
                                                </span>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Account number</p>
                                                    <p className='text-[#AB0207] '>{data?.originatorAccountNumber}</p>
                                                </span>
                                            </div>

                                            {/* Reciever details */}
                                            <div className='space-y-1 mb-5'>
                                                <p className='font-bold text-[16px] mb-5'>Receiver details</p>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Name</p>
                                                    <p className='text-[#AB0207] '>{data?.beneficiaryAccountName}</p>
                                                </span>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Bank</p>
                                                    <p className='text-[#AB0207] '>{data?.beneficiaryBankName.toUpperCase()}</p>
                                                </span>
                                                <span className='flex justify-between font-semibold text-[14px]'>
                                                    <p>Account number</p>
                                                    <p className='text-[#AB0207] '>{data?.beneficiaryAccountNumber}</p>
                                                </span>
                                            </div>
                                            <div className='flex flex-row items-end justify-center'>
                                                <button className='bg-[#D7161B] cursor-pointer flex items-center p-3 rounded text-[#fff] text-sm mr-3 w-full justify-center' onClick={actions[0].action}>
                                                    {actions[0].text}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>



                        </div>
                    )}
            </div >
        </div >
    )
}

export default Modal;