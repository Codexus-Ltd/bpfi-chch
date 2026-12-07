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
          <a href="https://www.firetree.co.nz" target="_blank" rel="noopener noreferrer"
            className="group mx-auto mt-5 block max-w-5xl rounded-3xl border border-orange-500/50 bg-white px-6 py-10 text-center shadow-[0_15px_60px_rgba(0,0,0,0.24)] transition hover:border-orange-400 hover:shadow-[0_16px_65px_rgba(249,115,22,0.13)] sm:px-12"
            aria-label="Visit FireTree — passive fire installation and remediation">
            <img src="data:image/webp;base64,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" alt="FireTree-led Installation, Compliance and Technology branding with BAKKER PFI and CODEXUS"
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