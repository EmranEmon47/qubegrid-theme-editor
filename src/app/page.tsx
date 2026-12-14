export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f5f2] p-8 text-[#20251f]">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#e2e5df] bg-white shadow-sm">
        <header className="flex items-center justify-between border-b border-[#e8ebe6] px-7 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718075]">QubeGrid</p>
            <h1 className="mt-1 text-xl font-semibold">Theme editor</h1>
          </div>
          <span className="rounded-full bg-[#edf3ee] px-3 py-1.5 text-sm font-medium text-[#2f4a3a]">Setup in progress</span>
        </header>
        <div className="grid flex-1 place-items-center p-8">
          <div className="max-w-md text-center">
            <div className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-[#2f4a3a] text-xl font-semibold text-white">Q</div>
            <h2 className="text-2xl font-semibold tracking-tight">Your storefront editor starts here</h2>
            <p className="mt-3 text-sm leading-6 text-[#68716a]">The Next.js application and styling foundation are ready. The Ember &amp; Oak Coffee customization workspace will appear here as the assessment features are implemented.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
