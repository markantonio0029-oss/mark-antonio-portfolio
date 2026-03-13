import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* HERO */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Russel Mark S. Antonio
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Virtual Assistant • Customer Support • Technical Support Specialist
          </p>

          <p className="mt-6 text-gray-700">
            Experienced support professional with 10+ years in the BPO industry
            helping global businesses manage customer service, technical
            support, account management, disputes, and operational tasks.
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href="mailto:mark.antonio0029@gmail.com"
              className="bg-black text-white px-6 py-3 rounded-xl"
            >
              Contact Me
            </a>

            <a
              href="#experience"
              className="border border-gray-300 px-6 py-3 rounded-xl"
            >
              View Experience
            </a>
          </div>
        </div>

        {/* PROFILE IMAGE */}
        <div className="flex justify-center">
          <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-lg bg-gray-200 flex items-center justify-center text-gray-500">
            Add Photo
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10">Core Skills</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Customer Support",
              "Email & Chat Support",
              "Technical Troubleshooting",
              "Account Management",
              "Payments & Refund Handling",
              "CRM & Client Communication",
            ].map((skill) => (
              <div
                key={skill}
                className="p-6 rounded-2xl border bg-gray-50 hover:shadow-md transition"
              >
                <div className="text-2xl mb-3">⭐</div>
                <p className="font-medium">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10">Work Experience</h2>

          <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl border">
              <h3 className="text-xl font-semibold">SiteMinder</h3>
              <p className="text-gray-500">May 2022 – Feb 2026</p>
              <p className="mt-2 text-gray-700">
                Managed financial accounts, payments, refunds, disputes,
                account creation and banking updates for hotel commerce
                platform clients.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border">
              <h3 className="text-xl font-semibold">Acquire BPO – Prospa</h3>
              <p className="text-gray-500">Jun 2019 – Apr 2022</p>
              <p className="mt-2 text-gray-700">
                Provided blended sales, customer service, collections, email
                support and live chat for a fintech lending platform.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border">
              <h3 className="text-xl font-semibold">TELUS</h3>
              <p className="text-gray-500">Oct 2017 – Feb 2019</p>
              <p className="mt-2 text-gray-700">
                Delivered technical support for internet fiber, smart TV, and
                landline services for Canadian telecom customers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border">
              <h3 className="text-xl font-semibold">Harte Hanks – Samsung</h3>
              <p className="text-gray-500">Oct 2014 – Jun 2017</p>
              <p className="mt-2 text-gray-700">
                Promoted to advanced technical support assisting customers with
                mobile devices, laptops, printers and connectivity issues.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border">
              <h3 className="text-xl font-semibold">Sutherland – HughesNet</h3>
              <p className="text-gray-500">Feb 2010 – Sep 2014</p>
              <p className="mt-2 text-gray-700">
                Satellite internet technical support including modem setup,
                connectivity troubleshooting and product upselling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-black text-white py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">Let's Work Together</h2>

          <p className="mt-4 text-gray-300">
            Available for Virtual Assistant, Customer Support, and Technical
            Support roles.
          </p>

          <div className="mt-6 space-y-2">
            <p>Email: mark.antonio0029@gmail.com</p>
            <p>Phone: 0939 317 1002</p>
            <p>Pateros, Metro Manila</p>
          </div>
        </div>
      </section>
    </main>
  );
}
