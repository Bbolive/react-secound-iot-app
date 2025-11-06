import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import NavBar from '../components/NavBar'


export default function PageA() {
  return (
    <div>
        <NavBar/>
            <Header/>
                PageA
                <br />
            <Footer/>
    </div>
  )
}
