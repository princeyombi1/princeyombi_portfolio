import { Instagram, Linkedin, Mail, MapIcon, MapPin, Phone, Send, Twitch, Twitter } from 'lucide-react'
import React from 'react'

export default function ContactSection() {
  return (
    <section id='contact' className='py-12 px-4 relative'>
        <div className='container mx-auto max-w-5xl '>
            <h2 className='text-3xl md:text-4xl font-bold mb-4 text-center '>
                Get In <span className='text-primary'>Touch</span>
            </h2>
            <p className='text-center text-muted-foreground mb-12 max-w-2xl mx-auto'>
                Have project in mind and want to collaborate ? Feel free to reach out.
                I'm always open to discussing new opportunities.
            </p>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-12 '>
                <div className='space-y-8 '>
                    <h3 className='text-2xl font-semibold mb-6'>
                        Contact information
                    </h3>
                    <div className='space-y-6 justify-center '>
                        <div className='flex items-start space-x-4'>
                            <div className='p-3 rounded-full bg-primary/10'>
                                <Mail className='h-6 w-6 text-primary'/>
                            </div>
                            <div>
                                <h4 className='font-medium'>
                                    Email
                                </h4>
                                <a href="mailto:yombifanny@gmail.com" className='text-muted-foreground hover:text-primary transition-colors'>
                                    yombifanny@gmail.com
                                </a>
                            </div>
                        </div>
                        <div className='flex items-start space-x-4'>
                            <div className='p-3 rounded-full bg-primary/10'>
                                <Phone className='h-6 w-6 text-primary'/>
                            </div>
                            <div>
                                <h4 className='font-medium'>
                                    Phone
                                </h4>
                                <a href="tel:+242064339009" className='text-muted-foreground hover:text-primary transition-colors'>
                                    (+242) 06 433 90 09
                                </a>
                            </div>
                        </div>
                        <div className='flex items-start space-x-4'>
                            <div className='p-3 rounded-full bg-primary/10'>
                                <MapPin className='h-6 w-6 text-primary'/>
                            </div>
                            <div>
                                <h4 className='font-medium'>
                                    Location
                                </h4>
                                <a className='text-muted-foreground transition-colors'>
                                    Brazzaville, Congo 
                                </a>
                            </div>
                        </div>
                        <div className='pt-8'>
                            <h4 className='font-medium mb-4'>
                                Connect with Me
                            </h4>
                            <div className="flex space-x-4 justify-center">
                                <a href="" className=''>
                                    <Linkedin/>
                                </a>
                                <a href="">
                                    <Twitter/>
                                </a>
                                <a href="">
                                    <Instagram/>
                                </a>
                                <a href="">
                                    <Twitch/>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                {/**CONTACT FORM */}
                <div className='bg-card p-8 rounded-lg shadow-xs'>
                    <h3 className='text-2xl font-semibold mb-6'>Send a message</h3>
                    <form className='space-y-6'>
                        <div className=''>
                            <label htmlFor="" className='bloc text-sm font-medium mb-2'>Your name</label>
                            <input type="text"
                            id='name'
                            name='name'
                            required
                            placeholder='Prince YOMBI...' 
                            className='w-full px-4 py-3 rounded-md border border-input bg-background focus:outlined-hidden focus:ring-2  focus:ring-primary'
                            />
                        </div>
                        <div className=''>
                            <label htmlFor="" className='bloc text-sm font-medium mb-2'>Your Email</label>
                            <input type="email"
                            id='email'
                            name='email'
                            required
                            placeholder='yombifanny@gmail.com' 
                            className='w-full px-4 py-3 rounded-md border border-input bg-background focus:outlined-hidden focus:ring-2  focus:ring-primary'
                            />
                        </div>
                        <div className=''>
                            <label htmlFor="" className='bloc text-sm font-medium mb-2'>Your message</label>
                            <textarea name="" id=""
                             className='w-full px-4 py-3 rounded-md border border-input bg-background focus:outlined-hidden focus:ring-2 focus:ring-primary resize-none'
                            >

                            </textarea>
                        </div>
                        <button className='btn btn-primary w-full flex items-center justify-center gap-2'>
                            Send Message
                            <Send size={16}/>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
  )
}
