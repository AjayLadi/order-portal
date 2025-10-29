import React from 'react';
import { products } from '../data/mock';

export default function Products(){
  return (
    <div className='space-y-4'>
      <div className='flex justify-between items-center'>
        <h3 className='text-xl font-semibold'>Products</h3>
        <button className='px-3 py-1 bg-blue-600 text-white rounded'>Add Product</button>
      </div>
      <div className='card'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {products.map(p=> (
            <div key={p.id} className='p-4 border rounded'>
              <div className='font-semibold'>{p.name}</div>
              <div className='text-gray-500'>₹{p.price.toFixed(2)}</div>
              <div className='text-sm mt-2'>Stock: {p.stock}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
