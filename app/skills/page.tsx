export default function SkillsPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <div className="page-kicker">skills</div>
          <h2 className="page-title">how i work with data &amp; models.</h2>
        </div>
        <p className="page-subtitle">
          I combine ML fundamentals, structured annotation practices, and clear reporting
          to support end-to-end AI workflows — from raw video to model-ready datasets.
        </p>
      </div>

      <section className="section">
        <div className="section-title">machine learning foundation</div>
        <div className="card-grid">
          <div className="card">
            <div className="card-label">ml knowledge</div>
            <div className="card-title">Supervised ML · CNNs · Evaluation</div>
            <div className="card-body">
              Understanding of core ML concepts, especially in computer vision
              tasks like classification and detection.
            </div>
            <ul className="card-bullets">
              <li>Basics of CNNs, convolution, and feature extraction</li>
              <li>Supervised learning workflows and performance metrics</li>
              <li>Experience contributing to ML-driven products through data</li>
            </ul>
          </div>

          <div className="card">
            <div className="card-label">tools &amp; libraries</div>
            <div className="card-title">Python · NumPy · Pandas · scikit-learn</div>
            <div className="card-body">
              Working with Python&apos;s data stack for cleaning, exploring, and preparing
              data for ML experimentation and analysis.
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">data annotation &amp; quality</div>
        <div className="card-grid">
          <div className="card">
            <div className="card-label">video &amp; image data</div>
            <div className="card-title">Bounding boxes · Object labels</div>
            <div className="card-body">
              Experience annotating video data frame-by-frame to support object
              detection and tracking use cases.
            </div>
            <ul className="card-bullets">
              <li>Consistent bounding box placement and class labelling</li>
              <li>Cross-checking edge cases and difficult frames</li>
              <li>Following project-specific guidelines with high accuracy</li>
            </ul>
          </div>

          <div className="card">
            <div className="card-label">quality &amp; reporting</div>
            <div className="card-title">Accuracy checks · QA · Feedback</div>
            <div className="card-body">
              Ensuring labels meet quality thresholds and documenting common
              errors so the entire team improves.
            </div>
            <ul className="card-bullets">
              <li>Peer reviews to catch annotation issues early</li>
              <li>Structured reports on error types and patterns</li>
              <li>Raising edge cases quickly to project leads</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">analytics &amp; communication</div>
        <div className="card-grid">
          <div className="card">
            <div className="card-label">data tools</div>
            <div className="card-title">Excel · Power BI · SQL (basics)</div>
            <div className="card-body">
              Using spreadsheets and dashboards to make annotation progress,
              quality, and blockers visible to stakeholders.
            </div>
          </div>
          <div className="card">
            <div className="card-label">collaboration</div>
            <div className="card-title">Documentation · KT · Training</div>
            <div className="card-body">
              Sharing knowledge with teammates through documentation, calls,
              and live walkthroughs of workflows and tools.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
