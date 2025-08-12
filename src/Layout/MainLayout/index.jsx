import React from 'react';
// import { Outlet, useLocation } from 'react-router';
import Navbar from '../Navbar';
// import DashboardNavbar from '../DashboardNavbar';
import Footer from '../Footer';
import { Outlet } from 'react-router';

function MainLayout() {
  // const location = useLocation();

  // // Əgər path /dashboard ilə başlayırsa, dashboard navbar göstər
  // const isDashboard = location.pathname.startsWith('/dashboard');


  //   // Dashboard səhifəsində footer göstərmə
  // const hideFooter = location.pathname.startsWith('/dashboard');
  return (
    <div>
      {/* {isDashboard ? <DashboardNavbar /> : <Navbar />}
      <Outlet />
       {!hideFooter && <Footer />} */}
       <Navbar/>
       <Outlet/>
       <Footer/>
    </div>
  );
}

export default MainLayout;
