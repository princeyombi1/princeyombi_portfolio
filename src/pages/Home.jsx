import React from 'react'
import ThemeToggle from '../components/ThemeToggle'
import StarBackgroung from '../components/StarBackgroung'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import SkillsSection from '../components/SkillsSection'
import ProjectsSection from '../components/ProjectsSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className='min-h-screen bg-background text-foreground overflow-x-hidden'>
        {/* Theme toggle*/}
          <ThemeToggle/>

        {/* Background Effects STARS*/}
          <StarBackgroung/>

        {/* Navbar*/}
          <Navbar/>

        {/* Main Section*/}
          <main>
            <HeroSection/>
            <AboutSection/>
            <SkillsSection/>
            <ProjectsSection/>
            <ContactSection/>
          </main>

        {/* Footer*/}
        <Footer/>
    </div>
  )
}
