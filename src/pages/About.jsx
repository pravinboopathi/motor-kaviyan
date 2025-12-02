import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import kaviyanImg from '../assets/kaviyan.jpg';
import kavinImg from '../assets/kavin.jpg';

const teamMembers = [
    {
        name: 'Meeth',
        role: 'Team Leader',
        description: 'Leading the team with vision and strategy for smart mobility solutions.',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop',
        socials: {
            facebook: '#',
            twitter: '#',
            linkedin: '#',
            instagram: '#'
        }
    },
    {
        name: 'Samrutha',
        role: 'Research Lead',
        description: 'Expert in data analysis and future mobility trends.',
        image: '/team/samrutha.jpg',
        socials: {
            facebook: 'https://www.facebook.com/share/1BbVUR36zS/',
            twitter: '#',
            linkedin: 'https://www.linkedin.com/in/samrutha26?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
            instagram: 'https://www.instagram.com/___.samrutha?utm_source=qr&igsh=aHA4dDJtYncybHow'
        }
    },
    {
        name: 'Kaviyan',
        role: 'Web Developer & Data Analyst',
        description: 'Passionate full-stack developer with experience in React, Tailwind CSS, and modern web technologies.',
        image: kaviyanImg,
        socials: {
            facebook: 'https://www.facebook.com/share/16vmEhsqq8/',
            twitter: 'https://x.com/s_kaviyan22674?t=kJ9WDH7O1AubHI5ki4vrWg&s=09',
            linkedin: 'https://www.linkedin.com/in/kaviyan-s',
            instagram: 'https://www.instagram.com/____kaviyan____?igsh=MWNmMzdlbnhxcXQxdg=='
        }
    },
    {
        name: 'Kavin Raj',
        role: 'ML Engineer',
        description: 'Developing intelligent models and data-driven solutions with a passion for AI and machine learning.',
        image: kavinImg,
        socials: {
            facebook: '#',
            twitter: '#',
            linkedin: '#',
            instagram: '#'
        }
    },
    {
        name: 'chendur',
        role: 'UI Designer',
        description: 'Crafting intuitive and beautiful user interfaces.',
        image: '/team/chendur.jpg',
        socials: {
            facebook: 'https://www.facebook.com/share/17PZCwGSMT/?mibextid=wwXIfr',
            twitter: '#',
            linkedin: 'https://www.linkedin.com/in/chendur-manogaran-ba0ba2391?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
            instagram: 'https://www.instagram.com/chendur_manogaran?igsh=ZmQ1N2x4a2Z1djdi&utm_source=qr'
        }
    },
    {
        name: 'Dhivya Shree',
        role: 'Hardware Designer',
        description: 'Designing efficient and durable hardware components.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
        socials: {
            facebook: '#',
            twitter: '#',
            linkedin: '#',
            instagram: '#'
        }
    },
];

const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen h-auto p-8 max-w-7xl mx-auto overflow-visible"
        >
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl font-bold text-center mb-16 text-white"
            >
                Meet Our Team
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-16">
                {teamMembers.map((member, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                        whileHover={{
                            y: -10,
                            boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
                        }}
                        className="bg-neutral-900/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/10 hover:shadow-blue-500/10 hover:border-blue-500/30 transition-all duration-300 flex flex-col items-center text-center group relative overflow-hidden"
                    >
                        {/* Role Badge */}
                        <div className="absolute top-4 right-4 bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-xs font-semibold border border-blue-500/20">
                            {member.role}
                        </div>

                        {/* Profile Image */}
                        <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-4 border-neutral-800 shadow-md group-hover:border-blue-500/50 transition-colors duration-300 mt-4">
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                            />
                        </div>

                        {/* Content */}
                        <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                        <p className="text-gray-500 mb-6 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                            {member.description}
                        </p>

                        {/* Social Icons */}
                        <div className="flex space-x-4 mt-auto">
                            <a href={member.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-500 transition-colors duration-300 p-2 rounded-full hover:bg-white/10">
                                <FaFacebookF className="w-4 h-4" />
                            </a>
                            <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-sky-400 transition-colors duration-300 p-2 rounded-full hover:bg-white/10">
                                <FaTwitter className="w-4 h-4" />
                            </a>
                            <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 transition-colors duration-300 p-2 rounded-full hover:bg-white/10">
                                <FaLinkedinIn className="w-4 h-4" />
                            </a>
                            <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-pink-500 transition-colors duration-300 p-2 rounded-full hover:bg-white/10">
                                <FaInstagram className="w-4 h-4" />
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default About;
