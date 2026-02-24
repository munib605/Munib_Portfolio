import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
    if (!experiences || experiences.length === 0) {
        return (
            <section
                id="experience"
                className="py-24 bg-gray-900 text-white text-center"
            >
                <p>No experience data available</p>
            </section>
        );
    }

    return (
        <section
            id="experience"
            className="scroll-mt-20 py-12 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom"
        >
            {/* Section Title */}
            <div className="text-center mb-16">
                <div className="relative inline-block">
                    <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
                    <span className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-full h-1 bg-[#8245ec]"></span>
                </div>

                {/* <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div> */}
                <p className="text-gray-400 mt-4 text-lg font-semibold">
                    A collection of my work experience and the roles I have taken in
                    various organizations
                </p>
            </div>

            {/* Experience Timeline */}
            <div className="relative">
                {experiences.length > 0 && (
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-white h-full"></div>
                )}

                {experiences.map((experience, index) => (
                    <div
                        key={experience.id || index}
                        className="relative flex flex-col sm:flex-row justify-center mb-16"
                    >
                        {/* Content Section */}
                        <div
                            className="w-full sm:w-3/4 p-6 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-105"
                        >
                            <div className="flex items-center space-x-6">
                                <div className="flex-1">
                                    <h3 className="text-xl sm:text-2xl font-semibold text-white">
                                        {experience.role}
                                    </h3>
                                    <h4 className="text-md text-gray-300">
                                        {experience.company}
                                    </h4>
                                    <p className="text-sm text-gray-500 mt-2">
                                        {experience.date}
                                    </p>
                                </div>
                            </div>

                            {experience.desc && (
                                <p className="mt-4 text-gray-400">{experience.desc}</p>
                            )}

                            {experience.skills && experience.skills.length > 0 && (
                                <div className="mt-4">
                                    <h5 className="font-medium text-white">Skills:</h5>
                                    <ul className="flex flex-wrap mt-2 gap-2">
                                        {experience.skills.map((skill, skillIndex) => (
                                            <li
                                                key={skillIndex}
                                                className="bg-[#8245ec] text-gray-300 px-3 py-1 text-xs rounded-lg border border-gray-400"
                                            >
                                                {skill}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
