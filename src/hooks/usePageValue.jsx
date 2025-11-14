import { useLocation } from 'react-router-dom';

const usePageValue = () => {
    const location = useLocation();

    const pathToPageValueMap = {
        '/dashboard': 'Dashboard',
        '/partners': 'All Partners',
        '/logs': 'Audit logs',
        '/admins': 'Admins',
        '/pending': 'Pending requests',
        '/approvals': 'My approvals',
        '/returned': 'Returned requests',
        '/partners/details': 'Hei God'
    };

    const getPageValue = () => {
        const pageValue = pathToPageValueMap[location.pathname];
        return {
            pageValue: pageValue || '',
            location: location
        };
    };

    return getPageValue();
};

export default usePageValue;

