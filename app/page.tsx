import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HomePage() {

  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-zinc-900">

        {/* BACKGROUND IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-90"
          style={{
            backgroundImage:
              "url('/christchurch.png')",
          }}
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/20" />

        {/* CONTENT */}
        <div className="relative mx-auto max-w-7xl px-6 py-32 md:py-44">

          <p className="mb-6 text-sm uppercase tracking-[0.4em] text-orange-500">
            BAKKER PFI — South Island
          </p>

          <h1 className="max-w-6xl text-5xl font-bold leading-tight md:text-7xl">
            Passive Fire Inspection
            <br />
            & Compliance Support
          </h1>

          <p className="mt-10 max-w-3xl text-xl leading-10 text-zinc-300">
            Supporting building owners, IQPs, facility managers and contractors in Christchurch and Canterbury, with enquiries welcomed from across the South Island for passive fire inspections, compartmentation surveys, compliance reporting and BWOF remedial support.
          </p>

          {/* BUTTONS */}
          <div className="mt-14 flex flex-wrap gap-6">

            <Link
              href="/contact"
              className="rounded-full bg-orange-500 px-8 py-4 text-lg font-semibold text-black transition hover:bg-orange-400"
            >
              Contact Us
            </Link>

            <Link
              href="/learning"
              className="rounded-full border border-zinc-700 px-8 py-4 text-lg font-semibold transition hover:border-orange-500 hover:text-orange-500"
            >
              Passive Fire Learning
            </Link>

          </div>

        </div>

      </section>

      {/* SERVICES */}
      <section className="border-b border-zinc-900 bg-zinc-950 py-28">

        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-4xl">

            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-500">
              Services
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-6xl">
              South Island Passive Fire Compliance Services
            </h2>

          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {[
              {
                title: "Passive Fire Inspections",
                text: "Inspection of passive fire systems and identification of compliance defects within existing buildings.",
              },
              {
                title: "Compartmentation Surveys",
                text: "Surveying fire separations, risers and service penetrations throughout buildings and tenancy spaces.",
              },
              {
                title: "BWOF Remedial Support",
                text: "Supporting building owners and IQPs with passive fire defect identification and compliance pathways.",
              },
              {
                title: "Fire Door Assessments",
                text: "Identification of fire door defects, excessive gaps, missing smoke seals and non-compliant modifications.",
              },
              {
                title: "Compliance Reporting",
                text: "Structured passive fire reporting including defect registers, photographic documentation and survey records.",
              },
              {
                title: "Codexus Compliance Systems",
                text: "Digital passive fire compliance workflows powered by real inspection and installation knowledge.",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="rounded-3xl border border-zinc-800 bg-black p-8"
              >

                <h3 className="text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-6 leading-8 text-zinc-400">
                  {service.text}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* WHY IT MATTERS */}
      <section className="border-b border-zinc-900 py-28">

        <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:grid-cols-2">

          <div>

            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-500">
              Existing Building Compliance
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-6xl">
              Understanding Passive Fire Defects
            </h2>

          </div>

          <div className="space-y-8 text-lg leading-8 text-zinc-400">

            <p>
              Passive fire systems within existing buildings can become compromised over time due to renovations,
              tenant fitouts,
              service upgrades and poor workmanship.
            </p>

            <p>
              Defective penetrations,
              damaged fire separations,
              missing seals and non-compliant fire doors can compromise compartmentation performance.
            </p>

            <p>
              Many passive fire defects remain hidden above ceilings,
              within risers,
              service shafts and wall penetrations until inspections are carried out.
            </p>

            <p>
              BAKKER PFI LTD provides structured inspection and reporting workflows
              to help identify,
              document and manage these compliance issues in Christchurch and Canterbury, with South Island enquiries considered by arrangement.
            </p>

          </div>

        </div>

      </section>

      {/* CODEXUS */}
      <section className="border-b border-zinc-900 bg-zinc-950 py-28">

        <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:grid-cols-2">

          <div>

            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-500">
              Codexus Compliance Systems
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-6xl">
              Digital Passive Fire Compliance Workflows
            </h2>

          </div>

          <div className="space-y-8 text-lg leading-8 text-zinc-400">

            <p>
              Codexus is a digital passive fire compliance platform designed to organise inspections,
              defect registers,
              penetration records,
              compliance workflows and building documentation.
            </p>

            <p>
              The platform is powered by real-world inspection,
              reporting and installation knowledge provided by BAKKER PFI LTD.
            </p>

            <p>
              Codexus helps bring passive fire information together into a structured compliance ecosystem supporting BWOF workflows,
              IQP reporting and ongoing building compliance management.
            </p>

            <Link
              href="/codexus"
              className="inline-block rounded-full border border-orange-500 px-8 py-4 font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-black"
            >
              Explore Codexus
            </Link>

          </div>

        </div>

      </section>

      {/* BENJAMIN SECTION */}
      <section className="border-b border-zinc-900 py-28">

        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-16 lg:grid-cols-[420px_1fr]">

            {/* IMAGE */}
            <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">

              <img
                src="/ben-bakker.png"
                alt="Benjamin Bakker"
                className="h-full w-full object-cover"
              />

            </div>

            {/* CONTENT */}
            <div>

              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-500">
                Technical Leadership
              </p>

              <h2 className="text-5xl font-bold leading-tight md:text-6xl">
                Benjamin Bakker
              </h2>

              <p className="mt-6 text-2xl text-zinc-400">
                Technical Director & Passive Fire Compliance Specialist
              </p>

              <div className="mt-10 space-y-8 text-lg leading-8 text-zinc-400">

                <p>
                  Benjamin Bakker has over 10 years experience in the passive fire industry,
                  specialising in passive fire installation,
                  inspections,
                  compliance systems and reporting workflows.
                </p>

                <p>
                  He is a Level 3 PFP Certified professional,
                  a PS3 Auckland Council Author,
                  former FPANZ SIG Chair,
                  and current ASFP ANZ Council member.
                </p>

                <p>
                  Benjamin is leading the development of Codexus,
                  a digital passive fire compliance platform focused on inspections,
                  fire registers,
                  reporting systems,
                  defect management and compliance workflows.
                </p>

                <p>
                  Through BAKKER PFI LTD,
                  Benjamin is focused on supporting building owners,
                  IQPs,
                  consultants and contractors with passive fire inspection,
                  compartmentation surveys and compliance reporting in Christchurch and Canterbury, with wider South Island work discussed by arrangement.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* REGIONAL OPERATIONS */}
      <section className="border-b border-zinc-900 py-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-16 lg:grid-cols-2">

            {/* LEFT */}
            <div>

              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-500">
                Regional Operations
              </p>

              <h2 className="text-4xl font-bold leading-tight md:text-6xl">
                New Zealand, Australia & Singapore Operations
              </h2>

            </div>

            {/* RIGHT */}
            <div className="space-y-8 text-lg leading-8 text-zinc-400">

              <p>
                BAKKER PFI operates across New Zealand,
                Australia and Singapore,
                supporting passive fire inspections,
                compliance reporting,
                digital workflow systems and technical compliance support.
              </p>

              <p>
                Auckland remains the company’s primary operational base,
                providing ongoing real-world installation experience,
                technical product knowledge and practical industry understanding.
              </p>

              <p>
                This operational knowledge supports inspection and compliance workflows
                throughout Christchurch,
                Sydney and Singapore,
                helping bridge the gap between installation,
                inspection and compliance reporting.
              </p>

              <p>
                By maintaining active involvement within real construction and remediation environments,
                BAKKER PFI remains closely connected to tested systems,
                site conditions and evolving compliance challenges.
              </p>

              <p>
                This practical field experience forms the foundation of our reporting workflows,
                compartmentation surveys and Codexus digital compliance platform.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CONNECTED SPECIALIST BUSINESSES */}
      <section className="border-b border-zinc-900 bg-zinc-950 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.35em] text-orange-500">
            Connected Specialist Businesses
          </p>
          <h2 className="mt-4 text-center text-3xl font-bold tracking-tight text-white md:text-4xl">
            Installation <span className="text-orange-500">•</span> Compliance <span className="text-orange-500">•</span> Technology
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-8 text-zinc-400">
            Specialist businesses working together to support passive fire installation,
            independent compliance inspections and practical digital systems.
          </p>

          {/* Smaller specialist identities above the featured installation partner */}
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
            <a href="https://bakkerpfi.com" target="_blank" rel="noopener noreferrer"
              className="group flex flex-col items-center rounded-2xl border border-zinc-800 bg-black px-6 py-8 text-center transition hover:border-orange-500/80"
              aria-label="Visit BAKKER PFI main website">
              <div className="flex min-h-20 items-center justify-center">
                <img src="/logo.png" alt="BAKKER PFI logo" className="h-20 max-w-full object-contain"/>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">BAKKER PFI</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">Compliance, Inspections &amp; Technical Consultancy</p>
              <span className="mt-5 text-sm font-semibold text-orange-500 group-hover:text-orange-400">Main website ↗</span>
            </a>
            <a href="https://codexus.co.nz" target="_blank" rel="noopener noreferrer"
              className="group flex flex-col items-center rounded-2xl border border-zinc-800 bg-black px-6 py-8 text-center transition hover:border-orange-500/80"
              aria-label="Visit CODEXUS digital compliance systems">
              <div className="flex min-h-20 items-center justify-center gap-3">
                <svg aria-label="CODEXUS icon" role="img" width="66" height="66" viewBox="0 0 66 66" className="shrink-0">
                  <rect x="3" y="3" width="60" height="60" rx="12" fill="#0d1016" stroke="#e43c31" strokeWidth="2"/>
                  <path d="M33 7 L59 33 L33 59 L7 33 Z" fill="none" stroke="#e43c31" strokeWidth="3"/>
                  <path d="M33 20 L46 33 L33 46 L20 33 Z" fill="none" stroke="#ff8900" strokeWidth="3"/>
                </svg>
                <span className="text-left">
                  <span className="block text-2xl font-black tracking-wide text-white sm:text-3xl">CODEXUS</span>
                  <span className="block text-[9px] uppercase tracking-widest text-zinc-400">Passive Fire Compliance Systems</span>
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">Digital Compliance Technology</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">Digital registers, inspection workflows and compliance systems.</p>
              <span className="mt-5 text-sm font-semibold text-orange-500 group-hover:text-orange-400">Explore CODEXUS ↗</span>
            </a>
          </div>

          {/* Original FireTree logo, featured below the two specialist brands */}
          <a href="https://firetree.co.nz" target="_blank" rel="noopener noreferrer"
            className="group mx-auto mt-5 block max-w-5xl rounded-3xl border border-orange-500/50 bg-white px-6 py-10 text-center shadow-[0_15px_60px_rgba(0,0,0,0.24)] transition hover:border-orange-400 hover:shadow-[0_16px_65px_rgba(249,115,22,0.13)] sm:px-12"
            aria-label="Visit FireTree — passive fire installation and remediation">
            <img src="data:image/png;base64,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" alt="FireTree Installations original logo"
              className="mx-auto h-auto w-full max-w-[520px] object-contain" />
            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-700">Installation &amp; Remediation</p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-zinc-600">
              Passive fire installation, repair and remediation services supported by practical technical expertise.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-700 group-hover:text-orange-600">Visit FireTree ↗</span>
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">

        <div className="mx-auto max-w-5xl px-6 text-center">

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-500">
            Christchurch • Canterbury • South Island
          </p>

          <h2 className="text-4xl font-bold leading-tight md:text-6xl">
            Passive Fire Inspection & Compliance Support
          </h2>

          <p className="mx-auto mt-10 max-w-3xl text-xl leading-10 text-zinc-400">
            Contact Benjamin Bakker to discuss passive fire inspections,
            compartmentation surveys,
            BWOF remedial support and digital compliance workflows.
          </p>

          <div className="mt-14">

            <Link
              href="/contact"
              className="rounded-full bg-orange-500 px-10 py-5 text-lg font-semibold text-black transition hover:bg-orange-400"
            >
              Contact BAKKER PFI LTD
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}