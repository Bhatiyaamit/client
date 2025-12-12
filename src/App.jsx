import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import RoutesApp from './routes'
import Header from './components/common/Header'
import Footer from './components/common/Footer'

export default function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col "> 
        <Header />
        <main className=" grow-0  py-8 flex justify-center items-center px-5">
          
          <RoutesApp />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
