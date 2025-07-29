import React, { Children, use } from 'react';

import { Navigate } from 'react-router';

import Loading from '../LoadingPage/Loading';
import useUserRole from '../Hooks/UseUserRole';
import { AuthContex } from '../Contex/AuthContex';

const AdminRoute = ({ children }) => {
    const { user, loading } = use(AuthContex);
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