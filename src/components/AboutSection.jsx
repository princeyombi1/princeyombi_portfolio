import { Briefcase, Code, User } from 'lucide-react'
import React from 'react'

export default function AboutMe() {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container max-w-5xl mx-auto">
        <h2 className='text-3xl md:text-4xl font-bold mb-12 text-center'>
          Apropos de <span className='text-primary'> Moi</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className='space-y-6'>
            <h3 className='text-2xl font-semibold'>
              Développeur web passionné & Créateur de solutions digitales
            </h3>
            <p className='text-muted-foreground '>
               Développeur fullstack passionné, je conçois et développe des applications modernes, 
               performantes et évolutives, du front-end au back-end.
               Bilingue et ouvert sur le monde, je développe des expériences numériques adaptées 
               à des publics variés et multiculturels.
            </p>
            <p className='text-muted-foreground '>
              En tant que développeur et formateur, je partage mes connaissances en React, Flutter et 
              JavaScript pour rendre l’apprentissage accessible et inspirant, tout en construisant des 
              projets utiles et modernes.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <a href="#contact" className='btn btn-active btn-primary'>
                Contactez-moi
              </a>
              <a href="#" className='px-6 py-2 rounded-full border-primary text-primary hover:bg-primary/10 transition-colors duration-300'>
                Télechargez mon CV
              </a>
            </div>
          </div>
          <div className='grid grid-cols-1 gap-6'>
            <div className='gradient-border p-6 card-hover'>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className='h-6 w-6 text-primary'/>
                </div>
                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>
                    Developpement Web
                  </h4>
                  <p className='text-muted-foreground'>
                    Creation des sites webs responsives et applications web avec 
                    les frameworks modernes.
                  </p>
                </div>
              </div>
            </div>
            <div className='gradient-border p-6 card-hover'>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className='h-6 w-6 text-primary'/>
                </div>
                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>
                    UI/UX Design
                  </h4>
                  <p className='text-muted-foreground'>
                    Designé les interfaces utilisateurs intuitives et gestion de l'experiences utilisateurs.
                  </p>
                </div>
              </div>
            </div>
            <div className='gradient-border p-6 card-hover'>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className='h-6 w-6 text-primary'/>
                </div>
                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>
                    Gestion de projets
                  </h4>
                  <p className='text-muted-foreground'>
                    J’accompagne mes étudiants et collaborateurs dans la conduite de projets, en leur 
                    transmettant des méthodes claires et adaptées pour réussir en équipe.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
