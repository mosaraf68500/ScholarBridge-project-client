import React from 'react';
import Navbar from '../../components/shareableComponents/Navbar/Navbar';
import Footer from '../../components/shareableComponents/Navbar/Footer/Footer';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;