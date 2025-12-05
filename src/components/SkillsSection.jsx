import React, { useState } from 'react'

const skills = [
    //FrontEnd
    {name: "HTML/CSS", level: 95, category: "frontend"},
    {name: "JavaScript", level: 90, category: "frontend"},
    {name: "React", level: 85, category: "frontend"},
    
    //BackEnd
    {name: "NodeJS", level: 85, category: "backend"},
    {name: "Express", level: 85, category: "backend"},
    {name: "MongoDB", level: 90, category: "backend"},
    {name: "Python", level: 90, category: "backend"},
    {name: "Django", level: 90, category: "backend"},

    //Outils
    {name: "Git/GitHub", level: 90, category: "outils"},
    {name: "Docker", level: 70, category: "outils"},
    {name: "Kubernets", level: 80, category: "outils"},
    {name: "IA", level: 90, category: "outils"},
    {name: "Cloud", level: 80, category: "outils"},
    {name: "VSCODE", level: 80, category: "outils"},
]

const categories = ["tout", "frontend", "backend", "outils"]

export default function SkillsSection() {
    const [activeCategory, setActiveCategory] = useState("tout");
    const filteredSkills = skills.filter((skill)=>(
        activeCategory=="tout" || skill.category == activeCategory
    ))

  return (
    <section id='skills' className='py-24 px-4 relative'> 
        <div className="container mx-auto max-w-5xl">
            <h2 className='text-3xl md:text-4xl font-bold mb-12 text-center'>
                Mes <span className='text-primary'>Comptétences</span>
            </h2>

            {/* DISPLAY CATEGORIES - ALL - FRONTEND - BACKEND - TOOLS*/}
            <div className='flex flex-wrap justify-center gap-4 mb-12'>
                {
                    categories.map((category,key)=>(
                        <button key={key} 
                        onClick={()=>setActiveCategory(category)}
                        className={activeCategory==category ? 
                            'px-5 py-2 rounded-full transition-colors duration-300 capitalize bg-primary text-white' :
                            'px-5 py-2 rounded-full transition-colors duration-300 capitalize bg-card text-white'
                        }
                        > 
                            {category}
                        </button>
                    ))
                }
            </div>

            {/* DISPLAY SKILLS*/}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg-grid-cols-3 gap-6">
                {
                    filteredSkills.map((skill, key)=>(
                        <div key={key} className='bg-card text-white p-6 rounded-lg shadow-xs card-hover'>
                            <div className='text-left mb-4'>
                                <h3 className='font-semibold text-lg'> {skill.name} </h3>
                            </div>
                            <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                                <div className='bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]'
                                    style={
                                        {width: skill.level+ "%"}
                                    }
                                >

                                </div>
                            </div>
                            <div className='text-right mt-1'>
                                <span className='text-sm text-muted-foreground'> {skill.level} % </span>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    </section>
  )
}
