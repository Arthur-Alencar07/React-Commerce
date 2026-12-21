import React from 'react';
import ReactDOM from 'react-dom/client';
import "./index.scss";

import {BrowserRouter, Routes, Route} from "react-router-dom";

import LoginPage from './pages/login-page';
import Dashboard from './pages/dashboard';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginPage/>} />
        <Route path='/dashboard' element={<Dashboard/>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
