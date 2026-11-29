
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Code2, Download } from "lucide-react";
import {
    FaGithub,
    FaLinkedin,
    FaFacebook,
} from "react-icons/fa";

const RESUME_URL =
    "https://drive.google.com/file/d/1PUpfWqUiUjIHFnGtuPEm50ay5F_e0Oy0/view?usp=drive_link";

const socialLinks = [
    {
        name: "GitHub",
        href: "https://github.com/mahzamincodes",
        icon: FaGithub,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/mahzamin-khan-23877b275/",
        icon: FaLinkedin,
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/rimon.khan.512539/",
        icon: FaFacebook,
    },
];

const Hero = () => {
    return (
        <section
            id="home"
            className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden px-4 py-16 sm:px-6 lg:px-8"
        >
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 md:grid-cols-2 lg:gap-20">

                {/* Hero Content */}
                <div className="order-2 text-center md:order-1 md:text-left">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                        Welcome to my portfolio
                    </p>

                    <h1 className="mb-6 text-4xl font-bold leading-tight text-base-content sm:text-5xl lg:text-6xl">
                        Hi, I am{" "}
                        <span className="text-primary">
                            Mahzamin
                        </span>
                    </h1>

                    <p className="mx-auto mb-8 max-w-xl text-base leading-8 text-base-content/70 sm:text-lg md:mx-0">
                        Aspiring Full-Stack Web Developer passionate
                        about building modern, responsive, and
                        user-friendly web applications. I enjoy
                        learning new technologies and turning ideas
                        into practical digital experiences.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
                        <a
                            href="https://github.com/mahzamincodes?tab=repositories"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30"
                        >
                            <Code2 size={19} />
                            View My Projects
                        </a>

                        <a
                            href={RESUME_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30"
                        >
                            <Download size={19} />
                            Download Resume
                        </a>
                    </div>

                    {/* Social Links */}
                    <div className="mt-8 flex items-center justify-center gap-5 md:justify-start">
                        {socialLinks.map((social) => {
                            const Icon = social.icon;

                            return (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    className="text-2xl text-base-content/60 transition-all duration-300 hover:-translate-y-1 hover:text-primary"
                                >
                                    <Icon />
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Hero Image */}
                <div className="order-1 flex justify-center md:order-2">
                    <div className="group relative w-full max-w-[260px] sm:max-w-[320px] md:max-w-[340px] lg:max-w-[400px]">

                        {/* Soft Blue Glow */}
                        <div className="absolute -inset-5 rounded-full bg-blue-500/15 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                        {/* Hover Image Effect */}
                        <motion.div
                            whileHover={{
                                y: -8,
                                scale: 1.04,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 250,
                                damping: 18,
                            }}
                            className="relative cursor-pointer"
                        >
                            <Image
                                src="/Images/profile.jpg.jpeg"
                                alt="Mahzamin Khan - Professional headshot"
                                width={400}
                                height={500}
                                priority
                                className="relative h-auto w-full rounded-2xl object-cover shadow-2xl transition-shadow duration-500 group-hover:shadow-[0_20px_50px_rgba(59,130,246,0.3)]"
                            />
                        </motion.div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
