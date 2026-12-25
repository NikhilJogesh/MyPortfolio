import React from 'react';
const projects = {
  "Ripple": [
    "Ripple",
    "Campus operations simulator that uses synthetic data to trace disruptions, compare interventions and explain trade-offs in a Next.js sandbox."
  ],
  "EDITH": [
    "EDITH",
    "An accessibility prototype for blind and low-vision pedestrians. It ranks camera observations by risk and speaks one prioritized alert at a time."
  ],
  "Blockchain-Voting-System": [
    "SecureVote",
    "Campus election app with a Solidity contract that checks voter eligibility, records ballot commitments and tallies revealed votes."
  ],
  "ecointel": [
    "EcoIntel",
    "Environmental dashboard that combines Open-Meteo weather and air quality data with a Python regression model for hourly PM2.5 forecasts."
  ]
};

export default function Projects() {
  React.useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id === "AIRDECK" || Object.hasOwn(projects, id)) document.getElementById(id)?.scrollIntoView();
  }, []);
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 pt-24">
      <h2 className="text-4xl font-bold mb-10">Selected projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <article id="AIRDECK" className="scroll-mt-24 md:col-span-2 lg:grid lg:grid-cols-5 rounded-xl overflow-hidden border border-white/20 items-center">
          <video controls playsInline preload="none" poster="/AIRDECK.jpg" src="/AIRDECK.webm"
            className="w-full aspect-video bg-black lg:col-span-3" aria-label="AIRDECK silent mixer walkthrough" />
          <div className="p-5 lg:p-8 lg:col-span-2">
            <p className="uppercase tracking-widest text-xs text-white/70 mb-3">Gesture-controlled DJ mixer</p>
            <h3 className="font-bold text-3xl mb-3">AIRDECK</h3>
            <p className="text-white/75 leading-relaxed">Pinch to isolate vocals, close a fist to cut drums, or move an open palm to sweep the filter. I built a four-channel mixer that tracks hands in the browser and crossfades between songs. You can also play without a camera.</p>
            <p className="text-sm text-white/70 my-5">Next.js · TypeScript · MediaPipe · Web Audio</p>
            <div className="flex flex-wrap gap-5 items-center">
              <a className="inline-block px-4 py-3 bg-white text-black rounded-lg font-semibold hover:bg-white/90" href="https://nikhiljogesh.github.io/airdeck-demo/">Try the mixer ↗</a>
              <a className="underline underline-offset-4 py-3" href="https://github.com/NikhilJogesh/AIRDECK">View source ↗</a>
            </div>
          </div>
        </article>
        {Object.entries(projects).map(([repo, [name, description]]) => (
          <article key={repo} id={repo} className="scroll-mt-24 rounded-xl overflow-hidden border border-white/20">
            <video controls playsInline preload="none" poster={`/${repo}.jpg`} src={`/${repo}.webm`}
              className="w-full aspect-video bg-black" aria-label={`${name} silent walkthrough`} />
            <div className="px-5 pt-5">
              <h3 className="font-bold text-2xl mb-2">{name}</h3>
              <p className="text-white/75 leading-relaxed">{description}</p>
            </div>
            <a className="inline-block p-5 underline underline-offset-4" href={`https://github.com/NikhilJogesh/${repo}`}>View source ↗</a>
          </article>
        ))}
      </div>
      <article className="mt-12 border-t border-white/20 pt-8">
        <h2 className="text-2xl font-bold mb-3">RoboRoarz 2024 · Singapore</h2>
        <p className="max-w-2xl text-white/75 leading-relaxed">My school team was the only team selected from 30 schools to compete in Singapore. I competed in robot design, programmed a virtual robot to navigate mazes using block-based code, and raced a physical robot.</p>
        <a className="inline-block mt-4 underline underline-offset-4" href="https://www.linkedin.com/feed/update/urn:li:activity:7366705348197478402/">View competition photos on LinkedIn ↗</a>
      </article>
    </section>
  );
}
