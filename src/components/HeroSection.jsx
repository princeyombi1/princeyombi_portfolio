import { ArrowDown } from 'lucide-react'
import React from 'react'

export default function HeroSection() {
  return (
    <section id='hero' className='relative min-h-screen flex flex-col justify-center items-center px-4'>
        <div className="">
            <div className="">
                <h1 className='text-4xl md:text-5xl font-bold tracking-tight'>
                    <span className=''>Bonjour, Je suis </span>
                    <span className='text-blue-600'>Prince </span>
                    <span>YOMBI</span>
                </h1>
                <p className='text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto my-4'>
                     Fullstack developer et formateur, j’aime rendre les technologies accessibles grâce à des projets concrets et visuels.
                     <br/> J’aide les entreprises et les étudiants à transformer leurs idées en solutions web robustes et évolutives.
                </p>
                <div>
                    <a href="#projects">
                        <button className="btn btn-active btn-primary">Voir mes projets</button>
                    </a>
                </div>
            </div>
        </div>
        <div className="flex flex-col items-center justify-center  absolute bottom-8 animate-bounce">
            <span className='text-sm text-muted-foregroung mb-2'>Scroll</span>
            <ArrowDown className='h5 w-5 text-primary '/>
        </div>
    </section>
  )
}
