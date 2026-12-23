import React, { useState } from 'react';
import cases from '../demos.json';

function Ballot() {
  const [phase, setPhase] = useState('choose');
  const [choice, setChoice] = useState('');
  return <>
    <p>Practice election · local simulation, no wallet or blockchain transactions</p>
    {phase === 'choose' && ['Ada', 'Linus'].map(name =>
      <button key={name} onClick={() => {setChoice(name); setPhase('sealed')}}>Commit to {name}</button>)}
    {phase === 'sealed' && <>
      <p>Ballot committed. Only revealed votes count.</p>
      <button onClick={() => setPhase('counted')}>Reveal ballot</button>
      <button onClick={() => setPhase('expired')}>Miss deadline</button>
    </>}
    {['counted','expired'].includes(phase) && <>
      <p role="status">{phase === 'counted' ? 'Final tally · 1 vote for ' + choice : 'Final tally · 0 votes. The ballot was never revealed.'}</p>
      <button onClick={() => setPhase('choose')}>Start over</button>
    </>}
  </>;
}

export default function Demo({repo, name}) {
  const [index, setIndex] = useState(0);
  const rows = cases[repo];
  return <div className="p-5 space-y-4">
    <div className="text-sm text-white/75 leading-relaxed [&_button]:border [&_button]:border-white/40 [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:mr-2 [&_button]:my-2">
      {repo === 'Blockchain-Voting-System' ? <Ballot/> : <>
        <p>{{EDITH:'Choose a prepared scene to see the spoken alert.',Ripple:'Change the campus closure duration.',ecointel:'Select a rainfall reading.'}[repo]} Sample results from {name}.</p>
        {rows.map(([label], i) => <button key={label} aria-pressed={index === i}
          className={index === i ? 'bg-white text-black' : 'hover:bg-white/10'}
          onClick={() => setIndex(i)}>{label}</button>)}
        <div aria-live="polite"><p>{rows[index][1]}</p><strong className="text-white">{rows[index][2]}</strong></div>
      </>}
    </div>
    <a className="inline-block underline underline-offset-4" href={'https://github.com/NikhilJogesh/'+repo}>View source ↗</a>
  </div>;
}
