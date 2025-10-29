import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const submit = (e)=>{
    e.preventDefault();
    if(!email || !password){ setErr('Please fill both fields'); return; }
    localStorage.setItem('vp_auth', JSON.stringify({email}));
    navigate('/app');
  };

  return (
    <div className='min-h-screen flex items-center justify-center'>
      <div className='w-full max-w-md'>
        <div className='bg-white p-8 rounded-lg shadow'>
          <h1 className='text-2xl font-bold mb-4'>Vendor Portal Login</h1>
          <p className='text-gray-500 mb-4'>Sign in to access your vendor dashboard</p>
          {err && <div className='text-red-500 mb-2'>{err}</div>}
          <form onSubmit={submit} className='space-y-4'>
            <input value={email} onChange={e=>setEmail(e.target.value)} className='w-full border p-2 rounded' placeholder='Email' />
            <input type='password' value={password} onChange={e=>setPassword(e.target.value)} className='w-full border p-2 rounded' placeholder='Password' />
            <button className='w-full bg-blue-600 text-white p-2 rounded'>Sign in</button>
          </form>
        </div>
      </div>
    </div>
  );
}
