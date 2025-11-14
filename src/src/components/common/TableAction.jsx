// ViewAction.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdModeEditOutline, MdDelete } from "react-icons/md";
import Modal from './Modal';
import { useDispatch, useSelector } from 'react-redux';
import { deleteAdmin, modifyadmin, singlePartnerAccGen, singlePartnerDetail, getAlladmin } from '../../features/admin/adminSlice';

export const ViewAction = ({ data }) => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const handleView = (index) => {
        // Handle view action
        // console.log('View action', data);
        // handleDetail(index);
        dispatch(singlePartnerDetail(data))
        dispatch(singlePartnerAccGen(data))
        navigate(`details/${data.AccountId}`)
    };

    return (
        <a className="underline font-medium text-red-600 dark:text-red-500 hover:underline" onClick={() => handleView()}>
            View
        </a>
    );
};

// Transaction Detal
export const TransDetail = ({ handleDetail }) => {
    const navigate = useNavigate()
    const handleView = (index) => {
        // Handle view action
        // console.log('View action');
        // handleDetail(index);
        navigate('details')
    };

    return (
        <a className="underline font-medium text-red-600 dark:text-red-500 hover:underline" onClick={() => handleView()}>
            Details
        </a>
    );
};


// EditAndDeleteRoleAction.js
export const EditAndDeleteRoleAction = ({ data }) => {
    const dispatch = useDispatch()
    const { isLoading, loginStatus, errorMessage, modifyadminData, modifyadminStatus, deleteAdminData, deleteAdminStatus } = useSelector(
        (store) => store.admin
    );
    const [showEditModal, setShowEditModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)

    const options = [
        { value: "", label: "" },
        { value: "Initiator", label: "Initiator" },
        { value: "Approver", label: "Approver" },
    ];

    const [roleData, setRoleData] = useState(data.Role);

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setRoleData(value);
    };

    const handleEditRole = () => {
        setShowEditModal(true)
    };

    const handleDeleteRole = () => {
        setShowDeleteModal(true)
    }

    // console.log({ modifyadminData, modifyadminStatus, roleData, isLoading })
    // console.log({ modifyadminStatus, modifyadminData, data, deleteAdminData })

    useEffect(() => {
        if (modifyadminStatus === 'fulfilled' || deleteAdminStatus === 'fulfilled') {
            setShowEditModal(false)
            setShowDeleteModal(false)
            dispatch(getAlladmin())
        }
    }, [modifyadminStatus, deleteAdminStatus])

    return (
        <div className='flex space-x-3'>
            <a className="flex space-x-2 items-center underline font-medium text-red-600 dark:text-red-500 hover:underline" onClick={handleEditRole}>
                <MdModeEditOutline /><span> Edit Role</span>
            </a>
            <span></span>
            <a href="#" className="flex space-x-2 items-center underline font-medium text-red-600 dark:text-red-500 hover:underline" onClick={handleDeleteRole}>
                <MdDelete /><span> Delete Admin</span>
            </a>

            {/* Modify Modal */}
            <Modal
                state='modify'
                title={data?.StaffName}
                desc={data?.Email}
                options={options}
                role={roleData}
                handleEditChange={handleEditChange}
                isLoading={isLoading}
                actions={[
                    {
                        text: 'Cancel',
                        action: () => {
                            setShowEditModal(false)
                            // dispatch(modifyadmin({ AdminUserId: data.AdminUserId, Role: data.Role }));
                        },
                    },
                    {
                        text: 'Done',
                        action: () => {
                            dispatch(modifyadmin({ AdminUserId: data.AdminUserId, Role: roleData }));
                        },
                    },
                ]}
                show={showEditModal}
                hide={() => setShowEditModal(false)}
            />
            {/* } */}

            {/* Delete Modal */}
            {/* {showDeleteModal && */}
            <Modal
                state='delete'
                title='Delete Admin'
                desc='Are you sure you would like to continue'
                isLoading={isLoading}
                actions={[
                    {
                        text: 'No, go back',
                        action: () => {
                            setShowDeleteModal(false);
                        }
                    },
                    {
                        text: 'Yes, delete',
                        action: () => {
                            dispatch(deleteAdmin(data.AdminUserId));
                        }
                    },
                ]}
                show={showDeleteModal}
                hide={() => setShowDeleteModal(false)}
            />
            {/* } */}

        </div>
    );
};

// export default EditAndDeleteRoleAction;