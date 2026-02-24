import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import profileImage from '../../assets/resizedImage.png';
import Tilt from 'react-parallax-tilt';

const About = () => {
    return (
        <section
            id="about"
            className="scroll-mt-20 py-8 px-4 md:px-12 lg:px-20 font-sans mt-16 md:mt-24 lg:mt-32"
        >
            <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-6 md:gap-10 max-w-6xl mx-auto">

                {/* Left Side: Text */}
                <div className="text-center md:text-left">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
                        Hi, I am
                    </h1>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight whitespace-nowrap">
                        Munib Ur Rehman
                    </h2>
                    <h3 className="text-xl sm:text-2xl text-white mb-4">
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
                    <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-6 leading-relaxed max-w-lg mx-auto md:mx-0">
                        I am a MERN Stack Developer passionate about building fast, scalable, and user-friendly web applications. With expertise in MongoDB, Express.js, React, and Node.js, I create solutions that blend performance with great design. Always exploring new tech to bring ideas to life.
                    </p>
                    <a
                        href="https://drive.google.com/file/d/1u-EMI1GfyXc-yxlPZJ7Dmnnu6q4QXOuY/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-white py-3 px-6 sm:px-8 rounded-full text-lg font-bold transition-transform duration-300 transform hover:scale-105 cursor-pointer"
                        style={{
                            background: 'linear-gradient(90deg, #8245ec, #a855f7)',
                            boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
                        }}
                    >
                        DOWNLOAD CV
                    </a>
                </div>

                {/* Right Side: Image with Tilt */}
                <div className="flex justify-center md:justify-end">
                    <Tilt
                        className="w-44 sm:w-56 md:w-72 lg:w-80"
                        tiltMaxAngleX={20}
                        tiltMaxAngleY={20}
                        perspective={1000}
                        scale={1.05}
                        transitionSpeed={1000}
                        gyroscope={true}
                    >
                        <div className="aspect-square w-full rounded-full border-2 border-[#8245ec] overflow-hidden min-w-[160px] min-h-[160px] sm:min-w-[224px] sm:min-h-[224px] md:min-w-[288px] md:min-h-[288px] lg:min-w-[320px] lg:min-h-[320px]">
                            <img
                                src={profileImage}
                                alt="Munib Ur Rehman"
                                className="w-full h-full object-cover object-center"
                            />
                        </div>
                    </Tilt>
                </div>

            </div>
        </section>
    );
};

export default About;