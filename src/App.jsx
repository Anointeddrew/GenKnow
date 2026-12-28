import { useState } from 'react';

const SUPPORT_EMAIL = ''; // Add your support email here.
const PLAY_URL = ''; // Add your Google Play link once the app is live.

const SAMPLE = {
  question: 'Which two major rivers meet at Lokoja?',
  options: ['Niger and Benue', 'Niger and Kaduna', 'Benue and Cross', 'Niger and Sokoto'],
  answer: 'Niger and Benue',
};

const TOPICS = [
  ['Africa', '#0F7B5F'], ['Science', '#2450B8'], ['World geography', '#8A3FA0'],
  ['History', '#A64B16'], ['Technology', '#1B6F86'], ['Sport', '#B02A4C'],
];

function TryIt() {
  const [choice, setChoice] = useState(null);
  return (
    <section className="card" aria-labelledby="sample">
      <h2 id="sample">{SAMPLE.question}</h2>
      {SAMPLE.options.map((option) => {
        const state = !choice ? '' : option === SAMPLE.answer ? 'right' : option === choice ? 'wrong' : '';
        return (
          <button key={option} className={`option ${state}`} disabled={Boolean(choice)} onClick={() => setChoice(option)}>
            <span>{option}</span>
            <span aria-hidden="true">{state === 'right' ? '✓' : state === 'wrong' ? '✕' : ''}</span>
          </button>
        );
      })}
      <p aria-live="polite" className="feedback">
        {choice && (choice === SAMPLE.answer ? 'Correct.' : `Not quite. It is ${SAMPLE.answer}.`)}
      </p>
      {choice && <button className="again" onClick={() => setChoice(null)}>Try again</button>}
    </section>
  );
}

export default function App() {
  return (
    <>
      <header className="wrap bar">
        <img src="./icon.png" alt="" width="40" height="40" />
        <strong>GK Quiz</strong>
      </header>

      <main className="wrap">
        <div className="hero">
          <div>
            <h1>How much do you know?</h1>
            <p>A general knowledge quiz for your phone. No account, and it works offline.</p>
            {PLAY_URL
              ? <a className="cta" href={PLAY_URL}>Get it on Google Play</a>
              : <p className="soon">Coming soon to Google Play</p>}
          </div>
          <TryIt />
        </div>

        <h2>Six topics, plus a mixed round</h2>
        <ul className="topics">
          {TOPICS.map(([name, color]) => <li key={name} style={{ borderColor: color }}>{name}</li>)}
        </ul>

        <h2>How a round works</h2>
        <p>Answer 10 questions with 20 seconds for each. At the end you see your score and the correct answers to the ones you missed. Your best score for each topic is saved on your phone.</p>
      </main>

      <footer className="wrap">
        <a href="./privacy-policy.html">Privacy policy</a>
        {SUPPORT_EMAIL && <a href={`mailto:${SUPPORT_EMAIL}`}>Contact support</a>}
        <span>© {new Date().getFullYear()} Tjac Solutions</span>
      </footer>
    </>
  );
}
