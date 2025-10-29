import React, { useState } from 'react';

export default function Settings(){
  const [name, setName] = useState('Vendor Owner');
  const [email, setEmail] = useState('owner@example.com');
  return (
    <div className='card'>
      <h3 className='text-xl font-semibold'>Settings</h3>
      <div className='mt-4 grid grid-cols-1 md:grid-cols-2 gap-4'>
        <input className='border p-2 rounded' value={name} onChange={e=>setName(e.target.value)} />
        <input className='border p-2 rounded' value={email} onChange={e=>setEmail(e.target.value)} />
        <button className='px-4 py-2 bg-blue-600 text-white rounded'>Save</button>
      </div>
    </div>
  );
}
