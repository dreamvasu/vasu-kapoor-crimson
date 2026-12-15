import { Project, SiteLink } from '@/components/project'

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-6 sm:px-10">
      <header className="border-b border-rule pt-14 pb-10 sm:pt-20 sm:pb-12">
        <h1 className="font-serif text-6xl leading-none tracking-[-0.055em] sm:text-8xl">Vasu Kapoor</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-body sm:text-xl">Software engineer. I build and review coding evaluation tasks for AI training, in the Terminal-Bench format with Docker environments and verifiers, and work as an AI reviewer and evaluator.</p>
      </header>
      <main>
        <section aria-labelledby="work" className="pt-10">
          <h2 id="work" className="section-title">Work</h2>
          <ol className="mt-7 flex flex-col gap-9">
            <Project title="eval-task-review" href="https://github.com/dreamvasu/eval-task-review" label="View on GitHub">An agent skill that reviews coding evaluation tasks for defects that let a solver pass without the skill, or make a correct solution fail. It checks the brief, the environment, the verifier and the reference solution.</Project>
            <Project title="Fixing a flight analyst agent" href="https://tourmaline-pegasus-77a40b.netlify.app" label="Open the console">A data analyst agent dropped from 6 of 6 to 2 of 6 on its evals after a playbook update. I traced each wrong answer to the rule behind it and fixed four rules to get back to 6 of 6 with no regressions.</Project>
            <Project title="Calibra">A multi-tenant Django platform for calibration laboratories, covering service requests, measurement uncertainty budgets and signed certificates, with a separate PostgreSQL schema for each lab. I was the architect.</Project>
          </ol>
        </section>
        <section aria-labelledby="elsewhere" className="mt-11 border-t border-rule py-8">
          <h2 id="elsewhere" className="section-title mb-4">Elsewhere</h2>
          <SiteLink href="https://github.com/dreamvasu">GitHub</SiteLink>
        </section>
      </main>
      <footer className="border-t border-rule py-6 text-sm text-body">Vasu Kapoor <span className="ml-2">{new Date().getUTCFullYear()}</span></footer>
    </div>
  )
}
