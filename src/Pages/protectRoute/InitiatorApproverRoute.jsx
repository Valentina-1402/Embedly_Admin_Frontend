import React from 'react';
import { Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { deCrypter } from '../../helper/encrypt';

const InitiatorApproverRoute = ({ children }) => {
    const { otpData } = useSelector((store) => store.auth);
    const storedOtpData = localStorage.getItem('user');
    const localStorageUserInfo = deCrypter(storedOtpData);
    console.log({ otpData }, localStorageUserInfo?.IsInitiator);

    if (!localStorageUserInfo || !otpData) {
        return <Navigate to="/" />;
    }

    if (!localStorageUserInfo.IsApprover && !localStorageUserInfo.IsInitiator) {
        return <Navigate to="/access-denied" />;
    }

    return <Route element={children} />;
};

export default InitiatorApproverRoute;