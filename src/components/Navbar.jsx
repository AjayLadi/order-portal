import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({title}){
  const navigate = useNavigate();
  const logout = ()=>{
    localStorage.removeItem('vp_auth');
    navigate('/login');
  };
  return (
    <div className='bg-[#234a8f] text-white p-4 rounded-t flex justify-between items-center'>
      <h2 className='text-2xl font-semibold'>{title}</h2>
      <div className='flex items-center gap-4'>
        <button className='px-3 py-1 bg-white/10 rounded' onClick={()=>navigate('/app/orders/all')}>Orders</button>
        <div className='flex items-center gap-3'>
          <div className='text-white'>The Spice House</div>
          <img src='https://i.pravatar.cc/40' className='w-10 h-10 rounded-full border' alt='profile' />
          <button className='px-3 py-1 bg-white text-blue-700 rounded' onClick={logout}>Logout</button>
        </div>
      </div>
    </div>
  );
}
