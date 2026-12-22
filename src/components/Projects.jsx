const projects = {
  "Ripple": [
    "Ripple",
    "Campus operations simulator that uses synthetic data to trace disruptions, compare interventions and explain trade-offs in a Next.js sandbox."
  ],
  "IDP-DEMO": [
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
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 pt-24">
      <h2 className="text-4xl font-bold mb-10">Selected projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {Object.entries(projects).map(([repo, [name, description]]) => (
          <a key={repo} href={`https://github.com/NikhilJogesh/${repo}`}
             className="rounded-xl overflow-hidden border border-white/20 hover:border-white/80">
            <img src={`/${repo}.jpg`} alt={`${name} interface`} loading="lazy" width="1440" height="930" />
            <div className="p-6">
              <h3 className="font-bold text-2xl mb-2">{name} ↗</h3>
              <p className="text-white/75 leading-relaxed">{description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
