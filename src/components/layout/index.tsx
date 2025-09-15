import * as React from 'react';
import { SidebarProvider } from '../ui/sidebar';

import { Outlet, Navigate} from 'react-router-dom';
import { useUserAuth } from '../context/userAuthContext';

import SideBar from './sidebar';
import AsideBar from './Aside';

const Layout: React.FunctionComponent = () => {
   const {user} = useUserAuth();

  return user? (
    <SidebarProvider className='w-full h-screen flex'>
      
       <div className='w-[20%]'><SideBar/></div>
        <div className='w-[60%]'><Outlet/></div>
        <div className='w-[20%] h-full'><AsideBar/></div>
       
    
    </SidebarProvider>
  ):  <Navigate to="/login" replace />;

};

export default Layout;
