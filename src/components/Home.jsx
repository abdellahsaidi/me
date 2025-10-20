import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { SiFiverr, SiUpwork } from "react-icons/si";
import myImage from "../assets/images/me.png";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <p className="text-purple-300 uppercase tracking-wide text-sm">
            WELCOME ...
          </p>
          <h1 className="text-5xl md:text-7xl font-bold">
            Hi, I'm <span className="text-purple-400">BDX</span>
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Web Developer &amp; Graphic Designer
            </span>
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            I am a student at USTHB University in Algeria, specializing in web development and digital design. My technical experience includes frontend development with React and backend development using Django REST Framework, along with database management through PostgreSQL and pgAdmin4. I am also skilled in creative design tools such as Adobe Photoshop, Lightroom, Premiere Pro, Figma, and Canva. I have a strong interest in full-stack development, UI/UX design, and digital creativity. I am passionate about continuous learning, creating innovative solutions, and improving both my technical and design skills.
          </p>

          <div className="flex gap-4 pt-4">
            <a
              href="https://github.com/abdellahsaidi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-purple-600 transition"
            >
              <FaGithub size={20} />
            </a>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/chill-bdx-11658338b/"
              target="_blank"
              rel="noopener noreferrer"
              // Added transform, scale, shadow, and duration for animation
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center 
                 hover:bg-purple-500 hover:scale-110 hover:shadow-lg 
                 transform transition duration-300 ease-in-out group" // Added 'group' for child animations
            >
              <FaLinkedin
                size={20}
                className="transition-transform duration-300 group-hover:scale-125"
              />
              {/* Icon scales slightly more than the parent container */}
            </a>

            {/* Fiverr */}
            <a
              href="https://www.fiverr.com/chillbdx/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center 
                 hover:bg-purple-500 hover:scale-110 hover:shadow-lg 
                 transform transition duration-300 ease-in-out group"
            >
              <SiFiverr
                size={20}
                className="transition-transform duration-300 group-hover:scale-125"
              />
            </a>

            {/* Upwork */}
            <a
              href="https://www.upwork.com/freelancers/~011494d9f9294db548?mp_source=share"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center 
                 hover:bg-purple-500 hover:scale-110 hover:shadow-lg 
                 transform transition duration-300 ease-in-out group"
            >
              <SiUpwork
                size={20}
                className="transition-transform duration-300 group-hover:scale-125"
              />
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="w-full h-[500px] bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-purple-500/20">
            <img
              src={myImage}
              alt="3D Character"
              className="w-4/5 h-auto object-contain"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-purple-600 rounded-full opacity-50 blur-xl"></div>
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-pink-500 rounded-full opacity-50 blur-xl"></div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <a
          href="#skills"
          className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center"
        >
          ↓
        </a>
      </div>
    </section>
  );
};

export default Home;
