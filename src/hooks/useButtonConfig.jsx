import { useState, useEffect } from 'react';
import { BsPlus } from "react-icons/bs";
import { PiExportFill } from "react-icons/pi";
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';

import { toggleLogoutModal } from '../features/auth/authSlice';
import { toggleProfileTab } from '../features/profileTab/profileTabSlice';
import { openModal } from '../features/modal/modalSlice';

const useButtonConfig = () => {
    // State initialization
    const [hideModal, setHideModal] = useState(false); // State for modal visibility
    const [buttonConfig, setButtonConfig] = useState({ // State for button configuration
        text: 'New Account', // Default button text
        action: null, // Default action (initially null)
        icon: null, // Default icon (initially null)
        hideModal: hideModal // Initial hideModal value (circular reference)
    });

    // Hooks
    const location = useLocation(); // Retrieves the current location object
    const dispatch = useDispatch(); // Accesses the Redux dispatch function

    const toggleHideModal = () => {
        setHideModal(prevHideModal => !prevHideModal);
    };

    // Effect triggered on dependency change
    useEffect(() => {
        // Variables for button configuration
        let action;
        let text = '';
        let icon = null;
        const route = location.pathname; // Current route path

        //reset current tab to 1
        dispatch(toggleProfileTab(1));

        // Switch case to determine button configuration based on route
        switch (route) {
            case '/branch':
                text = 'Add branch';
                icon = <BsPlus size={20} />; // Icon for adding a branch
                action = () => dispatch(openModal()); // Action to open a modal for branch addition
                break;
            case '/dashboard':
            case '/admins':
                text = 'Add admins';
                icon = <BsPlus size={20} />; // Icon for generating an account
                action = toggleHideModal; // Use the toggle function instead of directly toggling hideModal
                break;
            default:
                text = 'New Account';
                action = null; // Default action for unknown routes
                break;
        }

        // Update the button configuration state
        setButtonConfig({ text, action, icon, hideModal, toggleHideModal });
    }, [location.pathname, dispatch, hideModal]); // Dependencies for the effect

    return { ...buttonConfig, toggleHideModal }; // Return the configured button properties
};

export default useButtonConfig; // Export the custom hook
