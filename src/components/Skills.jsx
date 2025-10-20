import { useEffect } from 'react'
import { FaReact, FaPython, FaNodeJs, FaGitAlt, FaDatabase } from 'react-icons/fa'
import { SiDjango, SiPostgresql, SiTailwindcss, SiJavascript } from 'react-icons/si'
import { SiCanva, SiFigma, SiAdobepremierepro, SiAdobephotoshop } from 'react-icons/si'
import { FaGithub } from 'react-icons/fa'

const Skills = () => {
  const skills = [
    { icon: <FaReact size={50} />, name: 'React', color: '#61DAFB' },
    { icon: <FaPython size={50} />, name: "Python", color: "#3776AB" }, 
    { icon: <SiDjango size={50} />, name: 'Django', color: '#092E20' },
    { icon: <FaNodeJs size={50} />, name: 'Node.js', color: '#339933' },
    { icon: <SiPostgresql size={50} />, name: 'PostgreSQL', color: '#4169E1' },
    { icon: <SiJavascript size={50} />, name: 'JavaScript', color: '#F7DF1E' },
    { icon: <SiTailwindcss size={50} />, name: 'Tailwind', color: '#06B6D4' },
    { icon: <FaGitAlt size={50} />, name: 'Git', color: '#F05032' },
    { icon: <FaGithub size={50} />, name: 'GitHub', color: '#181717' },
    { icon: <FaDatabase size={50} />, name: 'REST API', color: '#FF6C37' },
    { icon: <SiCanva size={50} />, name: 'Canva', color: '#00C4CC' },
    { icon: <SiFigma size={50} />, name: 'Figma', color: '#F24E1E' },
    { icon: <SiAdobephotoshop size={50} />, name: 'Photoshop', color: '#31A8FF' },
    { icon: <SiAdobepremierepro size={50} />, name: 'Premiere Pro', color: '#9999FF' },
  ]

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center py-20 px-6">
      <div className="max-w-7xl mx-auto w-full text-center">
        <h2 className="text-5xl font-bold mb-4">
          My <span className="text-purple-400">Skills</span>
        </h2>
        <p className="text-gray-300 text-lg mb-16">Technologies I work with daily</p>

        <div className="w-full bg-purple-900/20 rounded-3xl border border-purple-500/20 p-8 md:p-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-3 p-4 md:p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:scale-110 transition-all duration-300 cursor-pointer animate-float"
                style={{
                  color: skill.color,
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="text-4xl md:text-5xl">{skill.icon}</div>
                <span className="text-white text-xs md:text-sm font-semibold text-center">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}

export default Skills
