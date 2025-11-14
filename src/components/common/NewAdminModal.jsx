import React, { useEffect, useState } from 'react'
import Button from './Button'
import ModalDetails from './ModalDetails'
import Input from './Input'
import BtnLoading from "../../helper/BtnLoading";
import { useDispatch, useSelector } from 'react-redux';
import { adminUser, resetAdminUserStatus, getAlladmin } from '../../features/admin/adminSlice';
import Modal from './Modal';

const NewAdminModal = ({ accModalOpen, toggleHideModal }) => {
    const [hideModal, setHideModal] = useState(true)
    const [activeButton, setActiveButton] = useState('single');
    const [showSuccessModal, setShowSuccessModal] = useState(true)

    const { isLoading, loginStatus, errorMessage, adminUserData, adminUserStatus } = useSelector(
        (store) => store.admin
    );
    const dispatch = useDispatch()
    const [formData, setFormData] = useState({
        Firstname: "",
        Lastname: "",
        Email: "",
        Role: "",
    });


    const options = [
        { value: "", label: "" },
        { value: "Initiator", label: "Initiator" },
        { value: "Approver", label: "Approver" },
    ];

    useEffect(() => {
        if (adminUserStatus === 'fulfilled') {
            setShowSuccessModal(true);
            dispatch(getAlladmin());
            setTimeout(() => {
                dispatch(resetAdminUserStatus())
                toggleHideModal()
            }, 3000)
        }
    }, [adminUserStatus])

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
    };

    const handleCancelButtonClick = () => {
        // Call the toggleHideModal prop to toggle the modal visibility in the Header component
        toggleHideModal();
    };

    const handleHide = () => {
        setHideModal(!handleHide)
    }

    const handleButtonClick = (value) => {
        setActiveButton(value);
    }

    const handleSubmit = () => {
        const { Firstname, Lastname, Email, Role } =
            formData;

        const isRequiredFieldsFilled =
            Firstname && Email && Role && Lastname;
        // const isPasswordValid = password.length >= 8;

        if (!isRequiredFieldsFilled) {
            console.log("Please fill in all required fields.");
        } else {
            console.log("Form Submitted:", formData);
            dispatch(adminUser(formData));
        }
    };

    // console.log({ formData, adminUserData, adminUserStatus })
    return (
        <div>
            {accModalOpen && hideModal === true && adminUserStatus === 'fulfilled' ? null : (
                <div

                    id="select-modal"
                    tabIndex="-1"
                    aria-hidden="true"
                    className="fixed top-0 right-0 bottom-0 left-0 flex items-center justify-center z-50 bg-black bg-opacity-50"
                >
                    <div className="relative p-10 w-[40%] max-w-2xl max-h-full" >
                        {/* Modal content */}
                        <div className="p-5 relative bg-white rounded-lg shadow dark:bg-gray-700 bg-center bg-no-repeat bg-blend-multiply" >
                            {/* Modal header */}

                            {/* Modal body */}
                            {/* Transaction details */}
                            <div className='flex flex-col justify-center items-center'>

                                <div className='w-full space-y-4 '>
                                    <div>
                                        <p className='text-center font-semibold'>Add Admin</p>
                                        <p className='text-center text-sm '>Kindly fill in the form below</p>
                                    </div>

                                    <div className='bg-[#FAFAFA] p-4 rounded-lg w-full space-y-4'>

                                        <Input
                                            label="First name"
                                            lableStyle="mb-1 font-semibold text-[13px]"
                                            type="text"
                                            inputStyle="border rounded p-2 "
                                            inputConStyle="flex flex-col"
                                            name="Firstname"
                                            id="firstName"
                                            onChange={handleChange}
                                        />
                                        <Input
                                            label="Last name"
                                            lableStyle="mb-1 font-semibold text-[13px]"
                                            type="text"
                                            inputStyle="border rounded p-2 "
                                            inputConStyle="flex flex-col"
                                            name="Lastname"
                                            id="lastName"
                                            onChange={handleChange}
                                        />

                                        <Input
                                            label="Email adress"
                                            lableStyle="mb-1 font-semibold text-[13px]"
                                            type="email"
                                            inputStyle="border rounded p-2 "
                                            inputConStyle="flex flex-col"
                                            name="Email"
                                            id="email"
                                            onChange={handleChange}
                                        />
                                        <Input
                                            options={options}
                                            label="Role"
                                            lableStyle="mb-1 font-semibold text-[13px]"
                                            type="select"
                                            inputStyle="border rounded p-2 "
                                            inputConStyle="flex flex-col"
                                            name="Role"
                                            id="role"
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='flex justify-end items-center'>
                                        <div className="flex rounded-t dark:border-gray-600 w-[45%]">
                                            <button
                                                onClick={handleCancelButtonClick}
                                                type="button"
                                                className="text-[#D7161B] bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white w-[50%]"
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
                                                <p className='pl-3'>Cancel</p>
                                                <span className="sr-only">Close modal</span>
                                            </button>
                                        </div>
                                        <Button label={isLoading ? <BtnLoading /> : "+ Add"} buttonStyle="text-white flex w-[20%] justify-center bg-[#D7161B] hover:bg-[#D7161B] focus:ring-4 focus:outline-none focus:ring-[#D7161B] font-medium rounded-lg text-sm py-2.5 text-center dark:bg-[#D7161B] dark:hover:bg-[#D7161B] dark:focus:ring-[#D7161B]" onClick={handleSubmit} />
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <Modal
                state='success'
                title={adminUserData}
                desc=''
                actions={[
                    {
                        text: 'Close',
                        action: () => {
                            setShowSuccessModal(false);
                        }
                    },
                ]}
                show={showSuccessModal}
            />
        </div>
    )
}

export default NewAdminModal
