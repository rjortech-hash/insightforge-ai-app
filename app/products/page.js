import PageTransition from "../../components/PageTransition";
import Link from "next/link";

export default function ProductsPage() {
  return (
    <PageTransition>
      <main className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <section className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 gradient-text">
              InsightForge AI Product Suite
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore our collection of AI-powered tools built to help your business
              scale smarter, faster, and more efficiently.
            </p>
          </section>

          {/* Products Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
            {/* InsightForge AI */}
            <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 p-8 rounded-2xl border border-purple-500/30 backdrop-blur-sm flex flex-col">
              <h2 className="text-2xl font-bold mb-4 text-white">InsightForge AI</h2>
              <p className="text-gray-300 mb-6">
                Turn text into instant insights: summarize, detect sentiment, and
                extract key information in seconds.
              </p>
              <ul className="space-y-2 mb-6 text-gray-300">
                <li>✔ Summarizes text instantly</li>
                <li>✔ Detects sentiment and tone</li>
                <li>✔ Extracts actionable insights</li>
              </ul>
              <Link
                href="/products/insightforge"
                className="mt-auto bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full text-center font-semibold hover:scale-105 transition-transform"
              >
                View Product
              </Link>
            </div>

            {/* FlowReply AI (Coming Soon) */}
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 p-8 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col opacity-75 relative">
              <span className="absolute top-4 right-4 bg-purple-500/30 text-white px-3 py-1 rounded-full text-sm border border-purple-500/50">
                Coming Soon
              </span>
              <h2 className="text-2xl font-bold mb-4 text-white">FlowReply AI</h2>
              <p className="text-gray-300 mb-6">
                Generate AI-powered customer support and sales responses automatically.
              </p>
              <ul className="space-y-2 mb-6 text-gray-300">
                <li>✔ Smart AI replies</li>
                <li>✔ Tone control</li>
                <li>✔ CRM-ready</li>
              </ul>
            </div>

            {/* BuildSmart AI (Coming Soon) */}
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 p-8 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col opacity-75 relative">
              <span className="absolute top-4 right-4 bg-purple-500/30 text-white px-3 py-1 rounded-full text-sm border border-purple-500/50">
                Coming Soon
              </span>
              <h2 className="text-2xl font-bold mb-4 text-white">BuildSmart AI</h2>
              <p className="text-gray-300 mb-6">
                Automatically generate landing page copy and UX messaging for your
                website.
              </p>
              <ul className="space-y-2 mb-6 text-gray-300">
                <li>✔ Landing page copy</li>
                <li>✔ CTA optimization</li>
                <li>✔ Fast iterations</li>
              </ul>
            </div>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
