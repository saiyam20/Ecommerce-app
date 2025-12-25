import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Product from './pages/Product';
import Contact from './pages/Contact';
import Order from './pages/Order';
import Login from './pages/Login';
import About from './pages/About';
import Placeorder from './pages/Placeorder';
import Cart from './pages/Cart';
import Navbar from './components/navbar';
import Footer from './components/Footer';
import Searchbar from './components/Searchbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Ensure this is imported

const App = () => {
  return (
    <div className="px-4 sm:px-5 md:px-7 lg:px-9">
      <ToastContainer />
      <Navbar />
      <Searchbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/Product/:productId" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/orders" element={<Order />} />
        <Route path="/About" element={<About />} />
        <Route path="/place-order" element={<Placeorder />} />
        <Route path="/Cart" element={<Cart />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
