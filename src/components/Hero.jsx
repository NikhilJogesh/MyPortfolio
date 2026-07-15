import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Instagram } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4">
            NIKHIL JOGESH
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-white/60 font-light mb-6">
            Developer &amp; Creator
          </p>
          <p className="text-base sm:text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
            Building things for the web. Passionate about clean code, great design,
            and sharing knowledge.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-8"
        >
          <a
            href="https://github.com/NikhilJogesh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-colors duration-200"
            aria-label="GitHub"
          >
            <Github size={32} />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={32} />
          </a>
          <a
            href="mailto:nikhil@example.com"
            className="text-white/60 hover:text-white transition-colors duration-200"
            aria-label="Email"
          >
            <Mail size={32} />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-colors duration-200"
            aria-label="Instagram"
          >
            <Instagram size={32} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-12"
        >
          <a
            href="#projects"
            className="inline-block border border-white/20 hover:border-white px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:bg-white hover:text-black"
          >
            View My Work
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;