export default function Report() {
  const findings = [
    "Attention & Focus",
    "Hyperactivity",
    "Impulsivity",
    "Emotional Regulation",
  ];

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      {/* Header */}
      <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 rounded-2xl p-6 mb-8 text-center">
        <h1 className="text-2xl font-bold mb-2 text-text-primary">
          Assessment Report for Sarah Thompson
        </h1>
        <p className="text-text-secondary">
          A sample layout for your final results screen.
        </p>
      </div>

      {/* Key Findings */}
      <h2 className="text-xl font-semibold mb-4 text-text-primary">
        Key Findings
      </h2>
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {findings.map((f) => (
          <div
            key={f}
            className="bg-background border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow hover:shadow-lg hover:-translate-y-1 transition-transform"
          >
            <h3 className="font-semibold mb-2 text-text-primary">{f}</h3>
            <p className="text-text-secondary text-sm">
              Brief explanation of the score/observation.
            </p>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <div className="bg-background border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow">
        <h3 className="font-semibold mb-3 text-text-primary">
          Next Steps & Recommendations
        </h3>
        <ul className="list-disc pl-5 text-text-secondary space-y-2">
          <li>Establish consistent routines and visual schedules.</li>
          <li>Break tasks into small, achievable steps.</li>
          <li>Coordinate with teachers on accommodations.</li>
          <li>Consider professional evaluation if needed.</li>
        </ul>
      </div>
    </section>
  );
}
