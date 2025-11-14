import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getTokenStatusFromLocalStorage } from '../helper/localstorage';
import { logout } from '../features/auth/authSlice';

const ProtectedRoute = ({ children }) => {
    const { otpData } = useSelector((store) => store.auth);
    console.log(getTokenStatusFromLocalStorage())
    const dispatch = useDispatch()

    // useEffect(() => {
    //     // window.location.reload();
    //     // return () => {
    //     // dispatch(logout('Logout successful'));
    //     // // }
    // }, []);

    return getTokenStatusFromLocalStorage() ? children : <Navigate to="/accessdenied" />;
};

export default ProtectedRoute;
