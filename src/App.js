import React from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./comps/home";
import VodInput from './comps/vodInput';
import './App.css';
import Footer from './comps/footer'
import MovieInfo from "./comps/movieInfo";

function App() {
  return (
    <BrowserRouter>
    <VodInput />
    <Routes>
      <Route path ="/" element={<Home />} />
      <Route path ="/home" element={<Home />} />
      <Route path="/info/:id" element={<MovieInfo />} />
    </Routes>
    <Footer />
    </BrowserRouter>
  );
}

export default App;
