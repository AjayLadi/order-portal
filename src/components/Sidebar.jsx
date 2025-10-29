import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar({collapsed, setCollapsed}){
  const items = [
    {to: '/app', label: 'Dashboard', key: 'dashboard'},
    {to: '/app/orders/all', label: 'Orders', key: 'orders'},
    {to: '/app/products', label: 'Products', key: 'products'},
    {to: '/app/reports', label: 'Reports', key: 'reports'},
    {to: '/app/settings', label: 'Settings', key: 'settings'}
  ];
  return (
    <aside className={`bg-[#1e3a8a] text-white ${collapsed? 'w-16' : 'w-64'} min-h-screen transition-all` }>
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* <div className="bg-white text-[#1e3a8a] font-bold rounded px-2 py-1">{collapsed? 'V' : 'VP'}</div> */}
          {!collapsed && <div className='text-lg font-semibold'>Vendor Portal</div>}
        </div>
        <button className='p-2 bg-white/10 rounded' onClick={()=>setCollapsed(!collapsed)}>☰</button>
      </div>
      <nav className='mt-6 flex flex-col gap-1 px-2'>
        {items.map(i => (
          <NavLink key={i.key} to={i.to} className={({isActive})=> 'px-3 py-2 rounded hover:bg-white/10 ' + (isActive? 'bg-white/20' : '')}>{!collapsed? i.label : i.label[0]}</NavLink>
        ))}
      </nav>
    </aside>
  );
}
