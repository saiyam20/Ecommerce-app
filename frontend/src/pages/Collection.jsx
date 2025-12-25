import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/Shopcontext';
import { assets } from '../assets/assets';
import Title from '../components/title';
import Productitem from '../components/Productitem';

const Collection = () => {
  const {products,search,showsearch}=useContext(ShopContext);
  
  const [showfilter, setshowfilter] = useState(false);
  const [filterproducts, setfilterproducts] = useState([]);
  const [Category, setcategory] = useState([]);
  const [Subcategory, setsubcategory] = useState([]);
  const [sorttype, setsorttype] = useState('relevant');

  const togglecategory = (e) => {
    if (Category.includes(e.target.value)) {
      setcategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setcategory((prev) => [...prev, e.target.value]);
    }
  };

  const togglesubcategory = (e) => {
    if (Subcategory.includes(e.target.value)) {
      setsubcategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setsubcategory((prev) => [...prev, e.target.value]);
    }
  };
  

  const applyfilter = () => {
    let productscopy = products.slice();
    if(showsearch && search){
      productscopy=productscopy.filter(item=>item.name.toLowerCase().includes(search.toLowerCase()));
    }

    // Check if category filter is applied
    if (Category.length > 0) {
      productscopy = productscopy.filter(item => {
        if (item.Category) {
          return Category.includes(item.Category);
        }
        return false;
      });
    }
  
    // Check if subcategory filter is applied
    if (Subcategory.length > 0) {
      productscopy = productscopy.filter(item => {
        if (item.Subcategory) {
          return Subcategory.includes(item.Subcategory);
        }
        return false;
      });
    }
  
    setfilterproducts(productscopy);
    console.log("Filtered Products: ", productscopy); // Debugging log
  };
  const sortproduct = () => {
    let filterproductcopy = filterproducts.slice();
    switch (sorttype) {
      case 'low-high':
        setfilterproducts(filterproductcopy.sort((a, b) => (a.price - b.price)));
        break;
      case 'high-low':
        setfilterproducts(filterproductcopy.sort((a, b) => (b.price - a.price)));
        break;
      default:
        applyfilter();
        break;
    }
  };

  useEffect(() => {
    if (products && products.length > 0) {
      
      applyfilter();
    }
  }, [Category, Subcategory, products,search,showsearch]);
  

  useEffect(() => {
    sortproduct();
  }, [sorttype]);

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* Filter options */}
      <div className='min-w-60'>
        <p onClick={() => setshowfilter(!showfilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>
          FILTERS
        </p>
        <img className={`h-3 sm:hidden ${showfilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
        
        {/* Category filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showfilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value="Men" onChange={togglecategory} /> Men
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value="Women" onChange={togglecategory} /> Women
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value="Kids" onChange={togglecategory} /> Kids
            </p>
          </div>
        </div>
        
        {/* Subcategory filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 my-5 ${showfilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>SUBCATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value="Top Wear" onChange={togglesubcategory}/> Top Wear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value="Bottom Wear" onChange={togglesubcategory}/> Bottom Wear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value="Winter Wear" onChange={togglesubcategory} /> Winter Wear
            </p>
          </div>
        </div>
      </div>
      
      {/* Right side UI */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1="ALL" text2="COLLECTIONS" />
          
          {/* Product Sort */}
          <select onChange={(e) => setsorttype(e.target.value)} className='border-2 border-gray-700 text-sm px-2'>
            <option value="relevant">Sort by: relevant</option>
            <option value="high-low">Sort by: High-low</option>
            <option value="low-high">Sort by: Low-high</option>
          </select>
        </div>

        {/* Map products */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filterproducts.map((item, index) => (
            <Productitem key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
