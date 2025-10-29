import React from 'react';
import { stats } from '../data/mock';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [{name:'Mon', sales:120},{name:'Tue', sales:200},{name:'Wed', sales:150},{name:'Thu', sales:250}];

export default function Reports(){ 
  return (
    <div className='space-y-4'>
      <div className='card'>
        <h3 className='text-xl font-semibold'>Sales Report</h3>
        <div className='mt-4 grid grid-cols-1 md:grid-cols-2 gap-4'>
          <div className='p-4'>
            <div className='text-gray-500'>Total Revenue</div>
            <div className='text-2xl font-bold'>₹{stats.totalRevenue}</div>
          </div>
          <div className='h-48'>
            <ResponsiveContainer width='100%' height='100%'>
              <BarChart data={data}>
                <XAxis dataKey='name' />
                <YAxis />
                <Tooltip />
                <Bar dataKey='sales' fill='#2563eb' />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
