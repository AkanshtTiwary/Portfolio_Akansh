import { useState } from 'react';
import { Link } from 'react-router-dom';

const steps = [
  ['Gateway', 'A registration request reaches the authentication service through the Express gateway.'],
  ['Authentication', 'The service generates a code and stores it in Redis for five minutes.'],
  ['RabbitMQ', 'The producer queues the email content for a separate worker.'],
  ['Mail worker', 'The consumer sends the email and acknowledges the message after delivery to the mail service.'],
];

export function EngineeringPlayground() {
  const [stage, setStage] = useState(0);
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-[#CFF56A]">ServiQ · Browser simulation</p>
      <h1 className="my-5 text-4xl font-bold">How a registration code reaches your inbox</h1>
      <p className="max-w-2xl text-zinc-300">
        Walk through <a className="underline" href="https://github.com/AryanCodeWizard/Serviq">AryanCodeWizard’s ServiQ</a>.
        This local walkthrough sends no requests or emails.
      </p>
      <div className="my-10 grid gap-3 sm:grid-cols-4">
        {steps.map(([label], index) => (
          <button key={label} type="button" aria-pressed={stage === index} onClick={() => setStage(index)}
            className={`rounded-xl border p-5 text-left ${stage === index ? 'border-[#CFF56A] bg-[#CFF56A] text-black' : 'border-white/30 hover:border-white'}`}>
            {index + 1}. {label}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-white/20 bg-zinc-950 p-8" aria-live="polite">
        <h2 className="mb-3 text-2xl font-bold">{steps[stage][0]}</h2>
        <p>{steps[stage][1]}</p>
        <button type="button" onClick={() => setStage((stage + 1) % steps.length)} className="mt-8 rounded-full bg-[#CFF56A] px-5 py-2 text-black">
          {stage === steps.length - 1 ? 'Start again' : 'Next step →'}
        </button>
      </div>
      <Link to="/projects/serviq" className="mt-8 inline-block underline">Read the maintenance notes</Link>
    </section>
  );
}
