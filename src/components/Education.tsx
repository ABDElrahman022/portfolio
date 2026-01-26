import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';

const Education: React.FC = () => {
  const education = [
    {
      // التعديل الأول: تصحيح اسم الشهادة ليكون شاملاً وقوياً
      degree: "Bachelor's Degree in Computers and Information Technology",
      institution: 'Egyptian E-Learning University (EELU)',
      location: 'Alexandria, Egypt',
      period: '2021 - 2025',
      description: 'Specialized in IT with a graduation project focused on AI, predictive analytics, and chatbot systems.',
      achievements: [
        'Ranked 1st in Class — Grade: Excellent with Honors (GPA 3.79/4.0)',
        'Faculty of Computers and Information Technology',
        'Graduation project focused on AI, predictive analytics, and chatbot systems (Grade: A+)',
        'Specialized in Artificial Intelligence and Data Science'
      ],
      gpa: '3.79/4.0',
      status: 'Distinction with Honors – Top of Class'
    }
  ];

  const courses = [
    {
      title: 'Machine Learning Engineer',
      issuer: 'Digital Egypt Pioneers (Microsoft)',
      date: 'Oct 2024',
      skills: ['Azure ML', 'ML Pipelines', 'Model Deployment', 'MLOps']
    },
    {
      title: 'Machine Learning',
      issuer: 'Electro Pi',
      date: 'Jul 2023 - Feb 2024',
      skills: ['Classification', 'Regression', 'Predictive Analytics', 'Production Systems']
    },
  ];

  const certifications = [
    {
      title: 'Machine Learning Engineer',
      issuer: 'Digital Egypt Pioneers (Microsoft)',
      date: 'Oct 2024',
      skills: ['Azure ML', 'ML Pipelines', 'Model Deployment', 'MLOps']
    },
    {
      title: 'IT Specialist - Device Configuration and Management',
      issuer: 'Certiport',
      date: 'Sep 2024',
      skills: ['Device Management', 'IT Configuration', 'System Administration']
    },
    {
      title: 'CCNA: Switching, Routing, and Wireless Essentials',
      issuer: 'Cisco',
      date: 'Jan 2024',
      skills: ['Networking', 'Routing', 'Switching', 'Wireless']
    },
    {
      title: 'Career Essentials in Generative AI',
      issuer: 'Microsoft and LinkedIn',
      date: 'Dec 2023',
      skills: ['Generative AI', 'LLMs', 'AI Applications']
    },
    {
      title: 'IoT AI Program',
      issuer: 'Digital Egypt Youth (MCIT)',
      date: 'Sep 2023',
      skills: ['IoT', 'AI Integration', 'Smart Systems']
    },
    {
      title: 'IoT Fundamentals: Connecting Things',
      issuer: 'Cisco',
      date: 'Sep 2023',
      skills: ['IoT Architecture', 'Connected Devices', 'IoT Protocols']
    },
    {
      title: 'HCIA AI',
      issuer: 'Huawei (EELU Certified)',
      date: 'Aug 2022',
      skills: ['AI Fundamentals', 'Huawei AI', 'Deep Learning']
    }
  ];

  return (
    <section id="education" className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Education & <span className="text-purple-400">Learning</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
        </div>

        {/* Formal Education */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            <GraduationCap className="w-6 h-6 text-purple-400 mr-3" />
            Formal Education
          </h3>
          
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">{edu.degree}</h4>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-purple-300 mb-2">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4" />
                      <span className="font-semibold text-sm">{edu.institution}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{edu.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-start lg:items-end space-y-2">
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium text-sm">{edu.period}</span>
                  </div>
                  <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 px-3 py-1 rounded-full text-sm border border-purple-500/30">
                    {edu.status}
                  </span>
                </div>
              </div>

              <p className="text-gray-300 mb-4 text-sm">{edu.description}</p>

              <div className="mb-4">
                <h5 className="text-base font-semibold text-white mb-3">Key Achievements:</h5>
                <ul className="grid md:grid-cols-2 gap-2">
                  {edu.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-gray-300 flex items-start space-x-2 text-sm">
                      <span className="text-purple-400 mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  <span className="text-white font-medium">Current GPA: {edu.gpa}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Courses */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            <BookOpen className="w-6 h-6 text-purple-400 mr-3" />
            Professional Courses
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="mb-4">
                  <h4 className="text-base font-bold text-white mb-2">{course.title}</h4>
                  <p className="text-purple-300 font-medium text-sm">{course.issuer}</p>
                  <p className="text-gray-400 text-sm">{course.date}</p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {course.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-xs border border-purple-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            <Award className="w-6 h-6 text-purple-400 mr-3" />
            Certifications
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="mb-4">
                  <h4 className="text-base font-bold text-white mb-2">{cert.title}</h4>
                  <p className="text-purple-300 font-medium text-sm">{cert.issuer}</p>
                  <p className="text-gray-400 text-sm">{cert.date}</p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-xs border border-purple-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-500/20">
            <h3 className="text-xl font-bold text-white mb-4">Lifelong Learning Philosophy</h3>
            <p className="text-gray-300 text-base max-w-3xl mx-auto">
              {/* التعديل الثاني: إضافة دور الـ Educator للفلسفة */}
              As an <span className="text-purple-300 font-semibold">AI Engineer and Tech Educator</span>, I believe in the power of continuous learning 
              and knowledge sharing. I actively pursue advanced AI technologies not just to build better systems, 
              but to empower the next generation of innovators through teaching and mentorship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
