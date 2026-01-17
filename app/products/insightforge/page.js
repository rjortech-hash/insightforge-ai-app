import PageTransition from "../../../components/PageTransition";

export default function InsightForgePage() {
  return (
    <PageTransition>
      <main style={{ maxWidth: "900px", margin: "auto", padding: "60px 20px" }}>
        <h1>InsightForge AI</h1>
        <p style={{ color: "#64748b", marginTop: "12px" }}>
          Transform text into instant insights with AI-powered summaries and
          sentiment analysis.
        </p>

        {/* Key Features */}
        <section style={{ marginTop: "40px" }}>
          <h3>Key Features</h3>
          <ul>
            <li>✔ Summarizes long-form text instantly</li>
            <li>✔ Detects sentiment and tone</li>
            <li>✔ Extracts actionable insights</li>
          </ul>
        </section>

        {/* Call to Action */}
        <a
          href="/"
          style={{
            display: "inline-block",
            marginTop: "40px",
            background: "#2563eb",
            color: "white",
            padding: "14px 20px",
            borderRadius: "10px",
            textDecoration: "none",
          }}
        >
          Launch InsightForge
        </a>
      </main>
    </PageTransition>
  );
}
