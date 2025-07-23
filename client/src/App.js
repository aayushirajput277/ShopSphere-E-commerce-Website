import React, { useState, useEffect } from "react";
import "./style.css";
import Preloader from "./components/Preloader/Preloader";
import Navbar from "./components/Navbar/Navbar";
import Allproducts from "./components/Products/Allproducts";
import { Routes, Route } from "react-router-dom";
import Checkout from "./components/Checking/Checkout";
import Info from './components/Checking/Info';
import Shipping from './components/Checking/Shipping';
import Payment from './components/Checking/Payment';
import Productlarge from "./components/Products/Productlarge";
import Productdata from "./components/Products/productdata.json";
import Carousel from "./components/Carousel/Carousel";
import { useNavigate } from "react-router-dom";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup"; 
import Newsletter from "./components/Newsletter/Newsletter";

export default function App() {
  const navigate = useNavigate();

  const [email, setemail] = useState("");
  const [number, setnumber] = useState("");
  const [search, setsearch] = useState("");
  const [categoryvalue, setcategoryvalue] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [filtereddata, updatefiltereddata] = useState(Productdata);

  function handleemailchange(event) {
    setemail(event.target.value);
  }

  function handlenumberchange(event) {
    setnumber(event.target.value);
  }

  function handlesetsearch(event) {
    navigate('/shop');
    setsearch(event.target.value);
  }

  function handlesetcategoryvalue(event) {
    navigate('/shop');
    setcategoryvalue(event.target.innerHTML);
  }

  function handleclearfilter() {
    updatefiltereddata(Productdata);
  }

  useEffect(() => {
    const NewData = Productdata.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
    updatefiltereddata(NewData);
  }, [search]);

  useEffect(() => {
    if (categoryvalue !== "") {
      const NewData = Productdata.filter(product => product.category === categoryvalue);
      updatefiltereddata(NewData);
    }
  }, [categoryvalue]);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  return isLoading ? (
    <div className="bg">
      <Preloader />
    </div>
  ) : (
    <div className="bg">
      <Navbar
        handlesetsearch={handlesetsearch}
        handlesetcategoryvalue={handlesetcategoryvalue}
        handleclearfilter={handleclearfilter}
      />
      <Routes>
        <Route path="/" element={<Carousel />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> {/* Signup route */}
        <Route path="/shop" element={<Allproducts data={filtereddata} />} />
        <Route path="/productlarge" element={<Productlarge />} />
        <Route path="/checkout" element={<Checkout />}>
          <Route
            index
            path="info"
            element={<Info emailchange={handleemailchange} numberchange={handlenumberchange} />}
          />
          <Route path="shipping" element={<Shipping email={email} number={number} />} />
          <Route path="payment" element={<Payment email={email} number={number} />} />
        </Route>
      </Routes>
      <Newsletter />
    </div>
  );
}
