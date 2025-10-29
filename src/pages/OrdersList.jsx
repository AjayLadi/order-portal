import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { orders } from '../data/mock';

function PlatformBadge({platformKey, name}){
  if(platformKey==='zomato') return <span className='badge platform-zomato px-3 py-1 rounded text-white'>{name}</span>;
  if(platformKey==='swiggy') return <span className='badge platform-swiggy px-3 py-1 rounded text-white'>{name}</span>;
  return <span className='badge bg-gray-100 text-gray-800 px-3 py-1 rounded'>{name}</span>;
}

export default function OrdersList(){
  const {status} = useParams(); // 'all'|'pending'|'processing'|'cancelled'
  const st = status==='all' ? 'All' : status.charAt(0).toUpperCase()+status.slice(1);
  const filtered = status==='all' ? orders : orders.filter(o=> o.status.toLowerCase()===status);
  return (
    <div className='space-y-4'>
      <div className='card'>
        <h3 className='text-xl font-semibold'>Orders - {st}</h3>
        <div className='mt-3 flex gap-2'>
          <Link to='/app/orders/all' className='px-3 py-1 rounded bg-gray-100'>All</Link>
          <Link to='/app/orders/pending' className='px-3 py-1 rounded bg-yellow-100 text-yellow-800'>Pending</Link>
          <Link to='/app/orders/processing' className='px-3 py-1 rounded bg-blue-100 text-blue-800'>Processing</Link>
          <Link to='/app/orders/cancelled' className='px-3 py-1 rounded bg-gray-100'>Cancelled</Link>
        </div>

        <div className='mt-4 overflow-x-auto'>
          <table className='w-full'>
            <thead className='text-left text-gray-600'>
              <tr><th className='py-2'>Order ID</th><th>Platform</th><th>Customer</th><th>Items</th><th>Amount</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {filtered.map(o=> (
                <tr key={o.id} className='border-t'>
                  <td className='py-3'>{o.id}</td>
                  <td><PlatformBadge platformKey={o.platformKey} name={o.platform} /></td>
                  <td>{o.customer}<div className='text-sm text-gray-500'>{o.phone}</div></td>
                  <td>{o.items}</td>
                  <td>₹{o.amount.toFixed(2)}</td>
                  <td>
                    {o.status==='Pending' && <span className='px-3 py-1 rounded status-pending'>{o.status}</span>}
                    {o.status==='Processing' && <span className='px-3 py-1 rounded status-processing'>{o.status}</span>}
                    {o.status==='Cancelled' && <span className='px-3 py-1 rounded status-cancelled'>{o.status}</span>}
                  </td>
                  <td><Link to={'/app/orders/view/'+o.id} className='px-3 py-1 bg-blue-600 text-white rounded'>View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
