import React from 'react';
import MainPage from './components/mainPage';
import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Accounts from './components/accounts';
import Handel from './components/handelpassword';
import Dashboard from './components/dashboard';
import Edit from './components/edit';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainPage/>}/>
        <Route path='/account' element={<Accounts/>}/>
        <Route path='/changepassword' element={<Handel/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/edit' element={<Edit/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;