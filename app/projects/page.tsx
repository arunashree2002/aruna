export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <div className="page-kicker">projects</div>
          <h2 className="page-title">things i&apos;ve built &amp; explored.</h2>
        </div>
        <p className="page-subtitle">
          A mix of ML-focused work and full stack projects that helped me connect
          theory with real-world implementations.
        </p>
      </div>

      <section className="section">
        <div className="section-title">selected work</div>
        <div className="card-grid">
          <div className="card">
            <div className="card-label">ml + iot</div>
            <div className="card-title">
              Robotic Electrical Lamp System – CNN-based Smart Automation
            </div>
            <div className="card-body">
              A CNN-driven presence detection system that controls lighting
              automatically using sensor inputs and ML predictions.
            </div>
            <ul className="card-bullets">
              <li>CNN model to detect presence and trigger light control.</li>
              <li>
                Integrated sensors (like LDR and motion) with microcontroller logic.
              </li>
              <li>Demonstrated end-to-end flow from data to working prototype.</li>
            </ul>
            <div className="link-row">
              <a
                href="https://github.com/arunashree2002"
                className="pill-link"
                target="_blank"
              >
                view related code on github
              </a>
            </div>
          </div>

          <div className="card">
            <div className="card-label">full stack</div>
            <div className="card-title">
              School Management System – Web Application
            </div>
            <div className="card-body">
              A full stack app for managing basic school operations, built as an
              academic project combining UI and database design.
            </div>
            <ul className="card-bullets">
              <li>Developed responsive interface using HTML, CSS, JavaScript.</li>
              <li>Created relational schema and operations with SQL.</li>
              <li>Deployed locally using XAMPP stack for testing.</li>
            </ul>
            <div className="link-row">
              <a
                href="https://github.com/arunashree2002"
                className="pill-link"
                target="_blank"
              >
                view related code on github
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
