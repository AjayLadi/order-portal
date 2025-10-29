import React, { useState } from 'react';
import { stats } from '../data/mock';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const sample = [{day:'Mon', val:5},{day:'Tue', val:10},{day:'Wed', val:8},{day:'Thu', val:18},{day:'Fri', val:12}];

export default function Dashboard(){
  const [activeTab, setActiveTab] = useState('accept');
  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
        <div className='card'><div className='text-gray-500'>Today's Orders</div><div className='text-2xl font-bold'>{stats.todayOrders}</div></div>
        <div className='card'><div className='text-gray-500'>Total Sales</div><div className='text-2xl font-bold'>₹{stats.totalRevenue}</div></div>
        <div className='card'><div className='text-gray-500'>Pending Orders</div><div className='text-2xl font-bold'>{stats.pending}</div></div>
        <div className='card'><div className='text-gray-500'>Products</div><div className='text-2xl font-bold'>{stats.productsCount || 24}</div></div>
      </div>

      <div className='card'>
        <div className='flex items-center justify-between'>
          <h3 className='text-xl font-semibold'>Orders</h3>
          <div className='flex gap-2'>
            <button onClick={()=>setActiveTab('accept')} className={`px-3 py-1 rounded ${activeTab==='accept' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Accept New Order</button>
            <button onClick={()=>setActiveTab('menu')} className={`px-3 py-1 rounded ${activeTab==='menu' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Update Menu</button>
            <button onClick={()=>setActiveTab('reports')} className={`px-3 py-1 rounded ${activeTab==='reports' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Reports</button>
          </div>
        </div>

        <div className='mt-6'>
          {activeTab==='accept' && <div className='text-gray-600'>Showing accept new orders list...</div>}
          {activeTab==='menu' && <div className='text-gray-600'>Menu update quick actions...</div>}
          {activeTab==='reports' && <div className='text-gray-600'>Reports and exports...</div>}
        </div>

        <div className='mt-6 h-48'>
          <ResponsiveContainer width='100%' height='100%'>
            <LineChart data={sample}>
              <Line type='monotone' dataKey='val' stroke='#2563eb' strokeWidth={2} />
              <CartesianGrid stroke='#eee' />
              <XAxis dataKey='day' />
              <YAxis />
              <Tooltip />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
