import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from '../components/Home';
import 'bootstrap/dist/css/bootstrap.min.css'
import TopMenu from '../components/TopMenu'
import Cats from '../components/Cats'
import Footer from '../components/Footer'
import {Routes, Route} from 'react-router-dom'
import Features from '../components/Features'

function App() {
  

  

  return (
    <>
    
     <TopMenu/>
     <Cats/>
     <Home greeting ="hello"/>
     <Footer/>
    
   
    </>
  )
}


export default App
