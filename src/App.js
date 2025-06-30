import logo from './logo.svg';
import './App.css';
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import ProductTypeList from "./ProductTypeList";
import ProductDetail from './ProductDetail'; 
import Header from "./Header";

function App() {
  return (
    
    <Router>
      <Header /> 
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/type/:typeId" element={<ProductTypeList />} />
        <Route path="/products/detail/:id" element={<ProductDetail />} />
      </Routes>
    </Router>
  );
}
export default App;