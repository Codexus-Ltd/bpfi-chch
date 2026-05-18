import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "About Ben Bakker | BAKKER PFI LTD",
  description:
    "Learn more about Benjamin Bakker, Passive Fire Compliance Specialist and Managing Director of BAKKER PFI LTD supporting inspections, BWOF remediation workflows and compliance reporting throughout New Zealand.",
};

const credentials = [
  {
    title: "ASFP ANZ Council",
    description:
      "Founding council member supporting passive fire industry development across Australia and New Zealand.",
  },
  {
    title: "FPANZ Experience",
    description:
      "Former FPANZ SIG Chair contributing to passive fire industry discussions and compliance workflows.",
  },
  {
    title: "NZQA Passive Fire",
    description:
      "Contributed to review and development discussions surrounding NZQA passive fire learning and qualification pathways.",
  },
{
  title: "Producer Statement Author",
  description:
    "Registered Auckland Council and Southern Building Control Group (SBCG) Producer Statement Author experienced with passive fire PS3 construction review documentation and compliance reporting workflows throughout New Zealand.",
},
  {
    title: "AS1530.4 Knowledge",
    description:
      "Working knowledge of AS1530.4 fire-rated systems and passive fire testing principles used throughout New Zealand.",
  },
  {
    title: "Compliance Reporting",
    description:
      "Focused on inspections, compartmentation reviews, BWOF remediation workflows and compliance reporting systems.",
  },
];

export default function AboutBenBakkerPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-black text-white">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-zinc-900 py-32">
          {/* BACKGROUND */}
          <div className="absolute inset-0">
            <img
              src="/christchurch.png"
              alt="Ben Bakker New Zealand"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/65" />

            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
          </div>

          {/* CONTENT */}
          <div className="relative z-10 mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1.2fr_0.8fr]">
            {/* LEFT */}
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-500">
                About Ben Bakker
              </p>

              <h1 className="text-5xl font-bold leading-tight md:text-7xl">
                Benjamin Bakker
              </h1>

              <p className="mt-8 max-w-3xl text-xl leading-9 text-zinc-300">
                Passive Fire Compliance Specialist focused on inspections,
                compartmentation reviews,
                BWOF remediation workflows and compliance reporting
                throughout Christchurch and New Zealand.
              </p>

              <div className="mt-10">
                <div className="flex flex-wrap gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
                    <p className="text-sm text-zinc-500">
                      Position
                    </p>

                    <p className="mt-2 text-lg font-semibold">
                      Managing Director
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
                    <p className="text-sm text-zinc-500">
                      Industry Focus
                    </p>

                    <p className="mt-2 text-lg font-semibold">
                      Existing Buildings
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
                    <p className="text-sm text-zinc-500">
                      Specialisation
                    </p>

                    <p className="mt-2 text-lg font-semibold">
                      Compliance Reporting
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="https://www.linkedin.com/in/benjamin1975/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-2xl bg-[#ff6e00] px-6 py-4 font-semibold text-white transition hover:bg-[#e66300]"
                  >
                    View Ben Bakker on LinkedIn →
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex items-center justify-center">
              <img
                src="/ben-bakker.png"
                alt="Benjamin Bakker"
                className="max-h-[720px] w-auto rounded-3xl border border-zinc-800 shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section className="border-b border-zinc-900 py-24">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-orange-500">
                Passive Fire Industry
              </p>

              <h2 className="text-4xl font-bold leading-tight md:text-6xl">
                Built From Real Industry Experience
              </h2>
            </div>

            <div className="space-y-8 text-lg leading-8 text-zinc-400">
              <p>
                Benjamin Bakker has been involved in passive fire
                installation,
                inspections,
                compartmentation reviews and compliance workflows
                throughout commercial buildings across New Zealand.
              </p>

              <p>
                His work focuses on improving visibility of passive fire
                systems through structured inspection and reporting workflows
                supported by practical installation knowledge.
              </p>

              <p>
                Through BAKKER PFI LTD,
                Benjamin supports building owners,
                IQPs,
                consultants and contractors with passive fire inspections,
                compliance reporting and remediation workflows.
              </p>

              <p>
                BAKKER PFI remains actively connected to passive fire
                installation and defect remediation,
                helping ensure inspection and reporting workflows remain
                practical,
                current and industry-focused.
              </p>
            </div>
          </div>
        </section>

        {/* CREDENTIALS */}
        <section className="border-b border-zinc-900 bg-zinc-950 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16">
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-orange-500">
                Industry Background
              </p>

              <h2 className="text-4xl font-bold leading-tight md:text-6xl">
                Experience & Industry Involvement
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {credentials.map((credential) => (
                <div
                  key={credential.title}
                  className="rounded-3xl border border-zinc-800 bg-black p-8"
                >
                  <h3 className="text-2xl font-bold">
                    {credential.title}
                  </h3>

                  <p className="mt-6 leading-8 text-zinc-400">
                    {credential.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AS1530.4 */}
        <section className="border-b border-zinc-900 py-24">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-orange-500">
                Fire-Rated Systems Knowledge
              </p>

              <h2 className="text-4xl font-bold leading-tight md:text-6xl">
                Understanding
                <br />
                AS1530.4 Systems
              </h2>
            </div>

            <div className="space-y-8 text-lg leading-8 text-zinc-400">
              <p>
                Benjamin has developed practical knowledge of passive fire systems
                used throughout New Zealand and Australia.
              </p>

              <p>
                This includes systems tested to AS1530.4,
                the primary Australian Standard used to assess the fire resistance
                of walls,
                floors,
                doors and service penetrations.
              </p>

              <p>
                Understanding how these systems are tested and installed assists
                with inspections,
                compartmentation reviews and compliance reporting workflows
                throughout existing buildings.
              </p>

              <p>
                He also maintains awareness of international passive fire testing
                standards including BS 476 and EN 1366 systems commonly referenced
                throughout global passive fire markets.
              </p>
            </div>
          </div>
        </section>

        {/* CODEXUS */}
        <section className="border-b border-zinc-900 bg-zinc-950 py-28">
          <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:grid-cols-2">
            <div>
              <img
                src="/Codexus_Logo.png"
                alt="Codexus Compliance Systems"
                className="h-100 w-auto"
              />
            </div>

            <div className="space-y-8 text-lg leading-8 text-zinc-400">
              <p>
                Benjamin is leading the development of Codexus,
                a digital passive fire compliance platform focused on inspections,
                fire registers,
                defect management,
                reporting systems and compliance workflows.
              </p>

              <p>
                Codexus is designed to improve visibility of passive fire systems
                throughout existing buildings while supporting long-term compliance
                management and remediation workflows.
              </p>

              <div className="pt-4">
                <Link
                  href="/codexus"
                  className="inline-flex rounded-full bg-orange-500 px-8 py-4 font-semibold text-black transition hover:bg-orange-400"
                >
                  Explore Codexus
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="py-32">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-500">
              Contact
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-6xl">
              Speak With BAKKER PFI LTD
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-zinc-400">
              Contact BAKKER PFI LTD to discuss passive fire inspections,
              compartmentation surveys,
              BWOF remediation workflows and compliance reporting support
              throughout Christchurch and New Zealand.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-orange-500 px-8 py-4 font-semibold text-black transition hover:bg-orange-400"
              >
                Contact BAKKER PFI LTD
              </Link>

              <a
                href="https://www.linkedin.com/in/benjamin1975/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-700 px-8 py-4 font-semibold transition hover:border-orange-500 hover:text-orange-500"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}