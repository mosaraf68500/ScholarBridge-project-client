import React, { Children } from 'react';
import useAuth from '../hooks/useAuth';

import { Navigate } from 'react-router';
import useUserRole from '../Hooks/UseUserRole';
import Loading from '../LoadingPage/Loading';

const AdminRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const { role, roleLoading } = useUserRole();

    if (loading || roleLoading) {
        return <Loading></Loading>
    }

    if (!user || role !== 'admin') {
        return <Navigate state={{ from: location.pathname }} to="/forbidden"></Navigate>
    }

    return children;
};

export default AdminRoute;