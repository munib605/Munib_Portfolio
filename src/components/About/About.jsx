import React from 'react'
import { Typewriter } from 'react-simple-typewriter';
import ReactTypingEffect from 'react-typing-effect'
import profileImage from '../../assets/resizedImage.png'
import Tilt from 'react-parallax-tilt';

const About = () => {
    return (
        <section
            id="about"
            className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
        >
            <div className="flex flex-col-reverse md:flex-row justify-between items-center">
                {/* Left Side */}
                <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
                    {/* Greeting */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
                        Hi, I am
                    </h1>
                    {/* Name */}
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight whitespace-nowrap">
                        Munib Ur Rehman
                    </h2>
                    <h3 className="text-xl text-white">
                        I am a{' '}
                        <span className="text-[#8245ec]">
                            <Typewriter
                                words={['Fullstack Developer', 'UI/UX Designer', 'Coder']}
                                loop={true}
                                typeSpeed={100}
                                deleteSpeed={50}
                                delaySpeed={2000}
                            />
                        </span>
                    </h3>
                    <p className='text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed'>
                        I am  a MERN Stack Developer passionate about building fast, scalable, and user-friendly web applications. With expertise in MongoDB, Express.js, React, and Node.js, I create solutions that blend performance with great design. Always exploring new tech to bring ideas to life.
                    </p>

                    <a
                        href="https://drive.google.com/file/d/1I_HTV0ovzBfds2uDfrDTQ6MpHxAtqawx/view?usp=drive_link"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
                        style={{
                            background: 'linear-gradient(90deg, #8245ec, #a855f7)',
                            boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
                        }}
                    >
                        DOWNLOAD CV
                    </a>
                </div>
                <div className="md:w-1/2 flex justify-center md:justify-end">
                    <Tilt
                   className="w-44 h-44 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] rounded-full"
                   tiltMaxAngleX={20}
                   tiltMaxAngleY={20}
                   perspective={1000}
                   scale={1.05}
                   transitionSpeed={1000}
                   gyroscope={true}
                 >
                        <div className="w-64 h-64 md:w-[463px] md:h-[463px] rounded-full overflow-hidden md:translate-x-24">
                            <img src={profileImage} alt="Munib Ur Rehman" className="w-full h-full object-cover" />
                        </div>
                    </Tilt>

                </div>

            </div>
        </section>
    )
}
export default About
