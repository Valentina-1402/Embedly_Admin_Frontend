import React from 'react';
import { Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { deCrypter } from '../../helper/encrypt';

const SuperAdminRoute = ({ children }) => {
    const { otpData } = useSelector((store) => store.auth);
    const storedOtpData = localStorage.getItem('user');
    const localStorageUserInfo = deCrypter(storedOtpData);

    // if (!localStorageUserInfo || !localStorageUserInfo.IsAdmin) {
    //     // Redirect if user is not logged in or not an admin
    //     return <Navigate to="/" />;
    // }

    if (!otpData) {
        // Redirect if no otpData is available
        return <Navigate to="/" />;
    }

    if (!localStorageUserInfo.IsAdmin) {
        // Redirect to access denied page if user is not admin
        return <Navigate to="/access-denied" />;
    }

    return <Route element={children} />;
};

export default SuperAdminRoute;
