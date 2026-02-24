import React from "react";
import { FaGraduationCap, FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

const Education = () => {
    const educationData = [
        {
            degree: "Bachelor of Science in Computer Science",
            school: "University of Engineering and Technology (UET), Lahore",
            year: "2021 – 2025",
            description: "BSc in Computer Science with expertise in software development, algorithms, and problem-solving, backed by hands-on project and internship experience.",
            tags: [
                "Data Structures & Algorithms",
                "Database Management Systems",
                "Operating Systems",
                "Software Engineering",
                "Artificial Intelligence",
                "Web Development",
                "Machine Learning"
            ],

            icon: <FaGraduationCap className="text-pink-500 text-5xl" />,
        },
        {
            degree: "FSc (Pre-Engineering)",
            school: "Fazaia Degree College Rafiqui Shorkot Cantt",
            year: "2019 – 2021",
            description:
                "Completed intermediate education with a focus on Mathematics, Physics, and Chemistry as part of the pre-engineering curriculum.",
            tags: ["Mathematics", "Physics", "Chemistry"],
            icon: <FaGraduationCap className="text-teal-400 text-5xl" />,
        },
    ];

    const certificationData = [
        {
            title: "Python Django Development",
            issuer: "Udemy",
            year: "2025",
            description:
                "Completed a comprehensive Django course covering models, views, templates, authentication, and REST API development.",
            tags: ["Python", "Django", "Web Development"],
            icon: <FaCertificate className="text-green-400 text-5xl" />,
            link: "https://www.udemy.com/certificate/UC-cef53fe5-852c-4c24-ade6-e3be0549c3b2/",
        },
        {
            title: "HTML & CSS Web Development",
            issuer: "Udemy",
            year: "2025",
            description:
                "Built responsive websites using HTML5 and CSS3, mastering layouts, flexbox, and grid systems.",
            tags: ["HTML", "CSS", "Responsive Design"],
            icon: <FaCertificate className="text-blue-400 text-5xl" />,
            link: "https://www.udemy.com/certificate/UC-38aac0e5-fcd9-4e5e-9a86-ee2ffe0efccb/",
        },
        {
            title: "Git & GitHub Version Control",
            issuer: "Udemy",
            year: "2024",
            description:
                "Learned version control, branching, merging, pull requests, and collaboration workflows with Git & GitHub.",
            tags: ["Git", "GitHub", "Version Control"],
            icon: <FaCertificate className="text-orange-400 text-5xl" />,
            link: "https://www.udemy.com/certificate/UC-02ce4fb8-fc8c-490a-8bd2-1e9051cd169c/",
        },
        {
            title: "SQL for Data Management",
            issuer: "Udemy",
            year: "2025",
            description:
                "Gained expertise in SQL queries, joins, database design, and data manipulation techniques.",
            tags: ["SQL", "Database", "MySQL"],
            icon: <FaCertificate className="text-purple-400 text-5xl" />,
            link: "https://www.udemy.com/certificate/UC-9bf7bbca-42e9-48ac-92a5-71e887ef9290/",
        },
    ];

    const openLink = (url) => {
        console.log("Attempt to open certificate:", url);
        if (!url) {
            alert("Certificate link is missing.");
            return;
        }

        // Ensure protocol present
        if (!/^https?:\/\//i.test(url)) {
            url = "https://" + url;
        }

        const newWindow = window.open(url, "_blank", "noopener,noreferrer");
        if (!newWindow) {
            // Popup blocked
            alert(`Popup blocked. Please allow popups or open this link manually:\n\n${url}`);
        }
    };

    return (
        <section id="education" className="scroll-mt-20 px-[7vw] py-20 text-center">
            {/* Education Section */}
            <h2 className="text-4xl font-bold text-white mb-3 text-center">
    <span className="mr-2">🎓</span>
    <span className="underline decoration-[#8245ec] decoration-4 underline-offset-8">
        EDUCATION
    </span>
</h2>
<p className="text-gray-400 text-center mb-8">
    My academic background and qualifications.
</p>



            <div className="space-y-8 max-w-4xl mx-auto">
                {educationData.map((item, index) => (
                    <div
                        key={index}
                        className="bg-gradient-to-r from-[#0a0a1a] via-[#12122a] to-[#0a0a1a]
                       border border-gray-700 hover:border-pink-500 
                       rounded-xl p-6 flex items-start space-x-6 shadow-lg 
                       hover:shadow-pink-500/40 transition-all duration-300 hover:-translate-y-1"
                    >
                        {item.icon}
                        <div className="text-left">
                            <h3 className="text-2xl font-semibold text-white">{item.degree}</h3>
                            <p className="text-gray-400">{item.school} • {item.year}</p>
                            <p className="text-gray-300 mt-2">{item.description}</p>
                            <div className="flex flex-wrap gap-2 mt-3">
                                {item.tags.map((tag, i) => (
                                    <span
                                        key={i}
                                        className="bg-[#1c1c2e] text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-700"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Certifications Section */}
            <div className="flex items-center justify-center gap-2 mt-16 mb-10">
                {/* Icon */}
                <span className="text-4xl">📜</span>

                {/* Text with centered underline */}
                <div className="relative inline-block">
                    <h2 className="text-4xl font-bold text-white">CERTIFICATIONS</h2>
                    <span className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-full h-1 bg-[#8245ec]"></span>
                </div>
            </div>






            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {certificationData.map((cert, index) => (
                    <div
                        key={index}
                        className="relative bg-gradient-to-br from-[#0a0a1a] via-[#12122a] to-[#0a0a1a]
                       border border-gray-700 hover:border-cyan-500 rounded-xl p-6
                       flex flex-col items-start shadow-lg hover:shadow-cyan-500/40 
                       transition-all duration-300 hover:-translate-y-1 group"
                    >
                        {/* Make overlay non-interactive so it doesn't block clicks */}
                        <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-cyan-500 transition-all duration-300 pointer-events-none"></div>

                        <div className="flex items-start space-x-6 relative z-10">
                            {cert.icon}
                            <div>
                                <h3 className="text-2xl font-semibold text-white">{cert.title}</h3>
                                <p className="text-gray-400">{cert.issuer} • {cert.year}</p>
                                <p className="text-gray-300 mt-2">{cert.description}</p>
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {cert.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="bg-[#1c1c2e] text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-700"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 
             hover:from-cyan-600 hover:to-blue-600 text-white px-5 py-2 
             rounded-full text-sm font-semibold shadow-md hover:shadow-cyan-500/40 
             transition-all duration-300 relative z-10"
                        >
                            <FaExternalLinkAlt className="text-white text-sm" />
                            View Certificate
                        </a>

                    </div>
                ))}
            </div>
        </section>
    );
};

export default Education;
