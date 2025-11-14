import React, { useState } from 'react';
import sterlingbglogo from "../../assets/sterlingbglog.svg"
import logo from "../../assets/logo.svg"
import Button from './Button';
import NewAccountModal from './NewAdminModal';

const AddAdmin = ({ modalOpen, toggleModal, }) => {
    const [accModalOpen, setAcctModalOpen] = useState(false);

    const handleCloseAddAdmin = () => {
        if (!accModalOpen) {
            toggleModal();
        }
    };

    const handleClick = () => {
        setAcctModalOpen(!accModalOpen);
    };

    // const bg = {
    //     backgroundImage: `url(${sterlingbglogo})`,
    // }

    return (
        <div>
            {modalOpen && !accModalOpen && (
                <div

                    id="select-modal"
                    tabIndex="-1"
                    aria-hidden="true"
                    className="fixed top-0 right-0 bottom-0 left-0 flex items-center justify-center z-50 bg-black bg-opacity-50"
                >
                    <div className="relative p-4 w-full max-w-md max-h-full" >
                        {/* Modal content */}
                        <div className="p-5 relative bg-white rounded-lg shadow dark:bg-gray-700 bg-center bg-no-repeat bg-blend-multiply"
                        // style={bg}
                        >
                            {/* Modal header */}
                            <div className="flex items-center justify-between p-4 md:p-5 rounded-t dark:border-gray-600">
                                {/* <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Open positions
                                </h3> */}
                                <button
                                    onClick={handleCloseAddAdmin}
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
                                        <p className='text-[#AB0207] '>&#8358;10,000</p>
                                    </span>
                                    <span className='flex justify-between font-semibold text-[14px]'>
                                        <p>Transaction date</p>
                                        <p className='text-[#AB0207] '>9/10/2023</p>
                                    </span>
                                    <span className='flex justify-between font-semibold text-[14px]'>
                                        <p>Transaction type</p>
                                        <p className='text-[#AB0207] '>Interbank</p>
                                    </span>
                                    <span className='flex justify-between font-semibold text-[14px]'>
                                        <p>Reference number</p>
                                        <p className='text-[#AB0207] '>31324676543</p>
                                    </span>
                                    <span className='flex justify-between font-semibold text-[14px]'>
                                        <p>Description</p>
                                        <p className='text-[#AB0207] '>Lorem Ipsum</p>
                                    </span>
                                </div>

                                {/* Sender details */}
                                <div className='space-y-1 mb-5'>
                                    <p className='font-bold text-[16px] mb-5'>Sender details</p>
                                    <span className='flex justify-between font-semibold text-[14px]'>
                                        <p>Name</p>
                                        <p className='text-[#AB0207] '>Aduragbemi Ajibola</p>
                                    </span>
                                    <span className='flex justify-between font-semibold text-[14px]'>
                                        <p>Bank</p>
                                        <p className='text-[#AB0207] '>FCMB</p>
                                    </span>
                                    <span className='flex justify-between font-semibold text-[14px]'>
                                        <p>Account number</p>
                                        <p className='text-[#AB0207] '>2011121314</p>
                                    </span>
                                </div>

                                {/* Reciever details */}
                                <div className='space-y-1 mb-5'>
                                    <p className='font-bold text-[16px] mb-5'>Receiver details</p>
                                    <span className='flex justify-between font-semibold text-[14px]'>
                                        <p>Name</p>
                                        <p className='text-[#AB0207] '>PiggyVest</p>
                                    </span>
                                    <span className='flex justify-between font-semibold text-[14px]'>
                                        <p>Bank</p>
                                        <p className='text-[#AB0207] '>Sterling</p>
                                    </span>
                                    <span className='flex justify-between font-semibold text-[14px]'>
                                        <p>Account number</p>
                                        <p className='text-[#AB0207] '>2011121314</p>
                                    </span>
                                </div>
                                <Button onClick={handleClick} label='Export' buttonStyle="text-white inline-flex w-full justify-center bg-[#D7161B] hover:bg-[#D7161B] focus:ring-4 focus:outline-none focus:ring-[#D7161B] font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-[#D7161B] dark:hover:bg-[#D7161B] dark:focus:ring-[#D7161B]" />

                            </div>
                        </div>
                    </div>
                </div>
            )}


        </div>
    );
};

export default AddAdmin;
