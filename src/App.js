import React from "react";
import ReactDom from "react-dom/client";
import Header from "./Components/Header";
import Restaurant from "./Components/Restaurant";
import {BrowserRouter, Routes, Route } from "react-router";
import Home from "./Components/Home";
import RestaurantMenu from "./Components/RestaurantMenu";
import SearchFood from "./Components/SearchFood";
import SecondaryHome from "./Components/SecondaryHome";
import { store } from "./Stored/Stores";
import { Provider } from "react-redux";
import Checkout from "./Components/Checkout";


// Header Seaction

function App(){
    
    return(
        <>
          <Provider store={store}>
           <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}></Route>
                <Route element={<SecondaryHome/>}>
                    <Route path="/restaurants" element={<Restaurant/>}></Route>
                    <Route path="/city/delhi/:id" element={<RestaurantMenu/>}></Route>
                    <Route path="/city/delhi/:id/search" element={<SearchFood/>}></Route>
                </Route>
                <Route path="/Checkout" element={<Checkout/>}></Route>
            </Routes>
           </BrowserRouter>
           </Provider>
        </>
    )
}

ReactDom.createRoot(document.getElementById('root')).render(<App/>)