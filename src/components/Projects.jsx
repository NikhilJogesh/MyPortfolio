import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Star, GitFork } from 'lucide-react';
import { GITHUB_USERNAME, GITHUB_TOKEN } from '../config';

// Fallback projects in case GitHub API fails
const FALLBACK_PROJECTS = [
  {
    id: 1,
    name: 'Awesome Project 1',
    description: 'A full-stack web application built with React and Node.js.',
    language: 'JavaScript',
    stargazers_count: 12,
    forks_count: 3,
    html_url: 'https://github.com/NikhilJogesh',
  },
  {
    id: 2,
    name: 'Developer Toolbox',
    description: 'CLI utilities for developers – linting, formatting, and more.',
    language: 'Python',
    stargazers_count: 8,
    forks_count: 2,
    html_url: 'https://github.com/NikhilJogesh',
  },
  {
    id: 3,
    name: 'Portfolio Website',
    description: 'My personal portfolio built with React and Tailwind CSS.',
    language: 'JavaScript',
    stargazers_count: 5,
    forks_count: 1,
    html_url: 'https://github.com/NikhilJogesh',
  },
];

const Projects = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const headers = {
      Accept: 'application/vnd.github.v3+json',
    };
    if (GITHUB_TOKEN) {
      headers.Authorization = `token ${GITHUB_TOKEN}`;
    }

    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`, { headers })
      .then(res => {
        if (res.status === 404) {
          throw new Error('User not found');
        } else if (res.status === 403) {
          throw new Error('Rate limit exceeded. Please add a GitHub token or try again later.');
        } else if (!res.ok) {
          throw new Error('Failed to fetch repositories');
        }
        return res.json();
      })
      .then(data => {
        setRepos(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('GitHub API error:', err);
        setError(err.message);
        setLoading(false);
        // Use fallback projects
        setRepos(FALLBACK_PROJECTS);
      });
  }, []);

  return (
    <section id="projects" className="py-20 px-4 bg-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">Projects</h2>
          <p className="text-white/50 mt-2">
            {error ? 'Showing some of my work (GitHub API temporarily unavailable)' : 'My latest open-source work on GitHub'}
          </p>
          {error && (
            <p className="text-yellow-400 text-sm mt-2">
              Note: {error}. Using fallback projects.
            </p>
          )}
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, index) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white/5 hover:bg-white/10 rounded-2xl p-6 border border-white/5 hover:border-white/20 transition-all duration-300 flex flex-col"
              >
                <h3 className="text-xl font-bold mb-2 truncate">{repo.name}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4 flex-grow">
                  {repo.description || 'No description provided.'}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {repo.language && (
                    <span className="text-xs font-mono bg-white/10 px-3 py-1 rounded-full text-white/70">
                      {repo.language}
                    </span>
                  )}
                  <span className="text-xs font-mono bg-white/10 px-3 py-1 rounded-full text-white/70 flex items-center gap-1">
                    <Star size={12} /> {repo.stargazers_count}
                  </span>
                  <span className="text-xs font-mono bg-white/10 px-3 py-1 rounded-full text-white/70 flex items-center gap-1">
                    <GitFork size={12} /> {repo.forks_count}
                  </span>
                </div>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-200 text-sm font-medium mt-auto"
                >
                  View Repository <ExternalLink size={16} />
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;