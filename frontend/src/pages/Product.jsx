import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/Shopcontext';
import { assets } from '../assets/assets';
import Relatedproduct from '../components/Relatedproduct';

const Product = () => {
  
  const {productId}=useParams();
  const {products , currency , addToCart}=useContext(ShopContext);
  const [productData,setproductData]=useState(false);
  const [image,setimage]=useState('')
  const [size,setsize]=useState('');
  const fetchproductdata=async()=>{
     products.map((item)=>{
      if(productId===item._id){
        setproductData(item);
        setimage(item.image[0]);
        
        return null;
      }
     })
  }
  useEffect(()=>{
    fetchproductdata();
  },[productId])


  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* Product data */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* Product images*/}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              productData.image.map((item,index)=>(
                <img onClick={()=>setimage(item)} src={item} key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'  />
              ))
            }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img src={image} className='w-full h-auto' alt="" />
          </div>
        </div>
        {/* product info*/}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className='pl-2'>(122)</p>


          </div>
          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item,index)=>(
                <button onClick={()=>{setsize(item)}} className={`border py-2 px-4 bg-gray-100 ${item===size ? `border-orange-500`:''}`} key={index}>{item}</button>
              ))}
            </div>
          </div>
          <button onClick={()=>addToCart(productData._id,size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5' />
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original Product</p>
            <p>Cash on Delivery is Available on this Order</p>
            <p>Easy Policy </p>
          </div>
        </div>
    </div>
    {/* review section */}
    <div className='mt-20'>
      <div className='flex '>
        <b className='border px-5 py-3 text-sm'>Description</b>
        <p className='border px-5 py-3 text-sm'>Review(122)</p>
      </div>
      <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
        <p>An ecommerce website e-commerce website for men's and women's products using Node.js, Express.js, MongoDB, and Pug. Implemented a user-friendly interface, dynamic product listings, and a secure contact form for inquiries. Enhanced the backend to handle data storage efficiently. The platform ensures seamless shopping experiences, improving customer engagement and driving business growth.</p>
        <p>A shirt is a versatile piece of clothing designed for both comfort and style. Typically made from fabrics like cotton, linen, or polyester, shirts come in various styles such as formal, casual, or sporty. They feature elements like collars, cuffs, and buttons, making them suitable for diverse occasions. Shirts are available in numerous patterns, colors, and fits, catering to individual preferences. Their adaptability makes them a wardrobe essential, perfect for pairing with trousers, jeans, or skirts for a polished look.</p>

      </div>
    </div>
    {/*  display related products   */}
    <Relatedproduct category={productData.category} subcategory={productData.subcategory} />

    </div>
  ) : <div className='opacity-0'></div>
}

export default Product;