import React from 'react';
import { User, Heart, Target, Zap } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Target, label: 'ML Projects Completed', value: '8+' },
    { icon: Zap, label: 'Years of AI Community Involvement', value: '2+' },
    { icon: Heart, label: 'Technologies Mastered', value: '15+' },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            About <span className="text-purple-400">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <User className="w-8 h-8 text-purple-400" />
              <h3 className="text-2xl font-bold text-white">Who I Am</h3>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              I am a Computer and Information Technology graduate ranked top of my class with a passion for both code and classrooms. 
              As an AI Engineer, I build advanced systems using RAG, LLMs, and Azure. As a Tech Educator, I translate complex 
              concepts into interactive learning experiences.
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              I have a proven track record of 97.6% model accuracy in my technical projects and a 99% quality assurance score 
              in my teaching career. Currently working as a Coding Instructor at iSchool, I deliver immersive AI curricula 
              while building scalable AI systems using cutting-edge technologies.
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              My dual expertise allows me to not only develop sophisticated AI solutions but also effectively communicate 
              and teach these technologies to the next generation of innovators. I bridge the gap between complex AI research 
              and practical, accessible education.
            </p>

            <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 p-6 rounded-xl border border-purple-500/20">
              <h4 className="text-xl font-semibold text-white mb-3">My Mission</h4>
              <p className="text-gray-300">
                To build scalable AI systems that solve real-world problems while empowering future innovators 
                through effective tech education. I believe in the power of combining technical excellence with 
                educational impact to drive meaningful change in the AI landscape.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="grid gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-lg">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">{stat.value}</div>
                      <div className="text-gray-400">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-slate-800/50 to-purple-900/20 p-8 rounded-xl border border-purple-500/20 backdrop-blur-sm">
              <h4 className="text-xl font-semibold text-white mb-4">Quick Facts</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Location:</span>
                  <span className="text-white">Alexandria, Egypt</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Education:</span>
                  <span className="text-white">Information Technology</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">GPA:</span>
                  <span className="text-white">3.79/4.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Specialization:</span>
                  <span className="text-white">AI & Machine Learning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
