// import { useState } from 'react'
// import './App.css'
import Navbar from "../components/Navbar"
import HeroSection from "../components/HeroSection"
import TopSkills from "../components/TopSkills"
import GreateWork from "../components/GreateWork"
import WhyHirefy from "../components/WhyHirefy"
import Testimonials from "../components/Testimonials"
import Footer from "../components/Footer"

function Home() {
  return (
    <>
   <div>
     <Navbar/>
   </div>
   <div>
     <HeroSection/>
   </div>
   <div>
     <TopSkills></TopSkills>
   </div>
   <div>
     <GreateWork/>
   </div>
   <div>
     <WhyHirefy/>
   </div>
   <div>
    <Testimonials/>
   </div>
   <div>
    <Footer/>
   </div>
    </>
  )
}

export default Home
