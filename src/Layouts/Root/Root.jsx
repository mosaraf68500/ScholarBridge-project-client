import React from 'react';
// import Navbar from '../../components/shareableComponents/Navbar/Navbar';
import Footer from '../../components/shareableComponents/Navbar/Footer/Footer';
import { Outlet } from 'react-router';
import Header from '../../pages/Header/Header';

const Root = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;