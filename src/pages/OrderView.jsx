import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { orders } from '../data/mock';

export default function OrderView(){
  const { id } = useParams();
  const order = orders.find(o=> String(o.id)===id);
  if(!order) return <div className='p-6 card'>Order not found</div>;
  return (
    <div className='card'>
      <h2 className='text-3xl font-bold mb-4'>Order #{order.id}</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
        <div><div className='text-gray-500'>Date</div><div>{order.date}</div></div>
        <div><div className='text-gray-500'>Customer</div><div>{order.customer}</div></div>
        <div><div className='text-gray-500'>Phone</div><div>{order.phone}</div></div>
        <div><div className='text-gray-500'>Status</div><div><span className='px-3 py-1 rounded status-processing'>{order.status}</span></div></div>
      </div>

      <div className='border-t pt-4'>
        <h3 className='text-lg font-semibold mb-2'>Items</h3>
        <table className='w-full'>
          <thead className='text-left text-gray-600'><tr><th>Product</th><th>Qty</th><th>Price</th></tr></thead>
          <tbody>
            {/* sample rows from items string */}
            <tr className='border-t'><td>Garlic Powder</td><td>2</td><td>₹25.00</td></tr>
            <tr className='border-t'><td>Cumin</td><td>3</td><td>₹30.00</td></tr>
            <tr className='border-t'><td>Cayenne Pepper</td><td>1</td><td>₹25.00</td></tr>
          </tbody>
        </table>
      </div>
      <div className='mt-4 flex justify-between items-center'>
        <div className='text-xl font-bold'>Total: ₹{order.amount.toFixed(2)}</div>
        <Link to='/app/orders/all' className='px-4 py-2 bg-gray-100 rounded'>Back to Orders</Link>
      </div>
    </div>
  );
}
