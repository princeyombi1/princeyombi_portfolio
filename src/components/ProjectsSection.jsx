import { ArrowRight, ExternalLink, Github } from 'lucide-react'
import React from 'react'

const projects = [
  {
    id : 1,
    title : "SAAS Landding Page",
    description : "A beautifull landing page app using React and Tailwing.",
    image : "/projects/project1.png",
    tags : ["react", "Tailwing", "Supabase"],
    demoUrl : "#",
    githubUrl : "#"
  },
  {
    id : 2,
    title : "Orbit Analystic DashBord",
    description : "Interactive Analystic Dashboard",
    image : "/projects/project2.png",
    tags : ["TypeScrip", "D3.js", "NextJs"],
    demoUrl : "#",
    githubUrl : "#"
  },
  {
    id : 3,
    title : "E-commerce Platform",
    description : "Full-featired E-commerce platform.",
    image : "/projects/project3.png",
    tags : ["react", "Node", "Stripe"],
    demoUrl : "#",
    githubUrl : "#"
  },
]

export default function ProjectsSection() {
  return (
    <section id='projects' className='py-24 px-4 relative'>
      <div className='container mx-auto mx-w-5xl'>
        <h2 className='text-3xl md:text-4xl font-bold mb-4'>
          <span>Featured <span className='text-primary'>Projects</span> </span>
        </h2>
        <p className='text-center text-muted-foregroung mb-12 max-w-2xl mx-auto'>
          Here are some of my recents projects. Each project was carefully crafted
          with attention to detail, performance and user experience.
        </p>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {
            projects.map((project, key)=>(
              <div key={key} className='bg-card rounded-lg overflow-hidden '>
                <div className='h-48 overflow-hidden'>
                  <img 
                  className='w-full h-full overflow-hidden object-cover transition-trasnform duration-300 hover:scale-110'
                  src={project.image} alt={project.title} />
                </div>
                <div className='p-6'> 
                  <div className="flex flex-wrap gap-2 mb-4">
                    {
                      project.tags.map((projectTag)=>(
                        <span className='px-2 py-1 text-xs font-medium border rounded-full bg-primary text-secondary-foregroung'>
                          {projectTag}
                        </span>
                      ))
                    }
                  </div>
                  <h3 className='text-xl font-semibold mb-1'>
                    {project.title}
                  </h3>
                  <p className='text-muted-foreground text-sm mb-4'>
                    {project.description}
                  </p>
                  <div className='flex justify-center items-center'>
                      <div className="flex space-x-3">
                        <a href={project.demoUrl} className='text-foreground/80 hover:text-primary trasition-colrs duration-300' target='_blank'>
                          <ExternalLink size={20}/>
                        </a>
                        <a href={project.githubUrl} className='text-foreground/80 hover:text-primary trasition-colrs duration-300' target='_blank'>
                          <Github size={20}/>
                        </a>
                      </div>
                  </div>
                </div>
              </div>
            ))
          }

        </div>
        <div className="text-center mt-12">
          <a href="https://github.com/princeyombi1" target='_blank'
          className='btn btn-primary w-fit flex items-center mx-auto gap-2'
          >
            Check My Github <ArrowRight size={16}/>
          </a>
        </div>
      </div>
    </section>
  )
}
