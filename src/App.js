import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import OrdersList from './pages/OrdersList';
import OrderView from './pages/OrderView';
import Products from './pages/Products';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

function RequireAuth({children}){
  const aut = localStorage.getItem('vp_auth');
  const loc = useLocation();
  if(!aut) return <Navigate to='/login' state={{from: loc}} replace />;
  return children;
}

export default function App(){
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Routes>
      <Route path='/login' element={<Login />} />
      <Route path='/app/*' element={
        <RequireAuth>
          <div className='flex'>
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
            <div className='flex-1 min-h-screen p-6 container-max'>
              <Navbar title='Vendor Portal' />
              <div className='mt-6'>
                <Routes>
                  <Route index element={<Dashboard />} />
                  <Route path='orders/:status' element={<OrdersList />} />
                  <Route path='orders/view/:id' element={<OrderView />} />
                  <Route path='products' element={<Products />} />
                  <Route path='reports' element={<Reports />} />
                  <Route path='settings' element={<Settings />} />
                </Routes>
              </div>
            </div>
          </div>
        </RequireAuth>
      } />
      <Route path='/' element={<Navigate to='/login' replace />} />
    </Routes>
  );
}
