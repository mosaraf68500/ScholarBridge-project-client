import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContex } from '../Contex/AuthContex';

import Loading from '../LoadingPage/Loading';
import useUserRole from '../Hooks/UseUserRole';

const ModaretorRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContex);
    const { role, roleLoading } = useUserRole();
    const location = useLocation();

    if (loading || roleLoading) {
        return <Loading />;
    }

    if (!user || role?.toLowerCase().trim() !== 'moderator') {
        return <Navigate state={{ from: location.pathname }} to="/forbidden"></Navigate>
    }

    return children;
};

export default ModaretorRoute;
