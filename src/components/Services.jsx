import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard';
import { motion } from "motion/react"


const Services = () => {

    const servicesData = [
        {
            title: 'Advertising',
            description: 'We turn bold ideas into captivating ads that resonate with your audience and drive results.',
            icon: assets.ads_icon,
        },
        {
            title: 'Content Marketing',
            description: 'we create and distribute valuable, and consistent content to  retain a clearly defined audience.',
            icon : assets.marketing_icon,
        },
        {
            title: 'Content Writting',
            description: 'We craft compelling content that tells your brand story and engages your audience.',
            icon: assets.content_icon,
        },
        {
            title: 'Social Media',
            description: 'We create and manage social media campaigns that boost your online presence.',
            icon: assets.social_icon,
        },
    ]

  return (
    <motion.div 
     initial="hidden"
       whileInView="visible"
       transition={{staggerChildren:0.2}}
       viewport={{once:true}}
    id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>

    <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-1 dark:hidden'/>
    <Title title='How can we help?' desc='We help you achieve your business goals through innovative digital solutions.'/>
<div className='flex flex-col md:grid grid-cols-2'>
    {servicesData.map((service, index)=> (
        <ServiceCard key={index} service={service} index={index}/>
    ))}
</div>
    </motion.div>
  )
}

export default Services