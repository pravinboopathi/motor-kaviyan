import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';
import kaviyanImg from '../assets/kaviyan.jpg';
import kavinImg from '../assets/kavin.jpg';

const teamMembers = [
    {
        name: 'Meeth',
        role: 'Team Leader',
        description: 'Visionary leadership driving smart mobility solutions.',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop',
        linkedin: '#',
    },
    {
        name: 'Samrutha',
        role: 'Research Lead',
        description: 'Expert analysis of future mobility trends and data.',
        image: '/team/samrutha.jpg',
        linkedin: 'https://www.linkedin.com/in/samrutha26',
    },
    {
        name: 'Kaviyan',
        role: 'Web Developer',
        description: 'Full-stack engineering with modern technologies.',
        image: kaviyanImg,
        linkedin: 'https://www.linkedin.com/in/kaviyan-s',
    },
    {
        name: 'Kavin Raj',
        role: 'ML Engineer',
        description: 'Architecting intelligent data-driven models.',
        image: kavinImg,
        linkedin: '#',
    },
    {
        name: 'Chendur',
        role: 'UI Designer',
        description: 'Crafting intuitive, elegant user interfaces.',
        image: '/team/chendur.jpg',
        linkedin: 'https://www.linkedin.com/in/chendur-manogaran-ba0ba2391',
    },
    {
        name: 'Dhivya Shree',
        role: 'Hardware Designer',
        description: 'Designing efficient, durable systems.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
        linkedin: '#',
    },
];

const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-white pt-16"
        >
            {/* Header */}
            <div className="py-16 border-b border-gray-200">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        OUR TEAM
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        A multidisciplinary team committed to redefining sustainable mobility
                    </p>
                </div>
            </div>

            {/* Team Grid */}
            <div className="py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {teamMembers.map((member, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="border border-gray-200 rounded-sm p-6 hover:border-[#0066cc] transition-colors"
                            >
                                {/* Image */}
                                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-gray-200 mx-auto">
                                    <img 
                                        src={member.image} 
                                        alt={member.name} 
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Info */}
                                <div className="text-center">
                                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                                        {member.name}
                                    </h3>
                                    <p className="text-sm text-[#0066cc] mb-3 font-medium">
                                        {member.role}
                                    </p>
                                    <p className="text-sm text-gray-600 mb-4">
                                        {member.description}
                                    </p>

                                    {/* Social */}
                                    <div className="flex justify-center gap-2">
                                        <a href={member.linkedin} className="text-gray-400 hover:text-[#0066cc] transition-colors">
                                            <Linkedin size={16} />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default About;
