export default function HomePage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <div className="page-kicker">machine learning · data annotation · quality</div>
          <h1 className="hero-main-title">
            turning <span className="hero-main-highlight">video data</span> into reliable ml signals.
          </h1>
        </div>
        <p className="page-subtitle">
          I&apos;m a Machine Learning Data Associate at Amazon with experience in video data
          annotation, quality analysis, and ML workflow support. I specialize in creating
          accurate datasets, dashboards, and documentation that help ML teams ship better models.
        </p>
      </div>

      <div className="hero-layout">
        <section>
          <p className="hero-body">
            My work focuses on bridging the gap between <strong>raw data</strong> and{" "}
            <strong>model-ready datasets</strong>. I enjoy spotting patterns, designing
            annotation logic, and collaborating with ML engineers to make sure every frame,
            bounding box, and label truly supports the machine learning goal behind it.
          </p>
          <div className="hero-tags">
            <span className="tag">video data annotation</span>
            <span className="tag">quality analysis (98%+)</span>
            <span className="tag">bounding box &amp; 3D labeling</span>
            <span className="tag">power bi dashboards</span>
            <span className="tag">excel-based trackers</span>
            <span className="tag">ml workflow understanding</span>
          </div>

          <section className="section">
            <div className="section-title">professional snapshot</div>
            <div className="section-body">
              Results-driven ML Data Associate with a track record of delivering
              <strong> high-accuracy annotations</strong>, data validation, and
              <strong> clear reporting</strong> for ML initiatives. Comfortable owning
              end-to-end annotation tasks, mentoring teammates, and supporting both
              engineering and business stakeholders.
            </div>
          </section>
        </section>

        <aside className="hero-meta-card">
          <div className="hero-meta-row">
            <div>
              <div className="meta-label">current role</div>
              <div className="meta-value">
                Machine Learning Data Associate · Amazon
              </div>
            </div>
            <div>
              <div className="meta-label">contact</div>
              <div className="link-row">
                <a href="mailto:arunashrees321@gmail.com" className="pill-link">
                  ✉ email
                </a>
                <a href="tel:+918431212459" className="pill-link">
                  ☏ call
                </a>
                <a
                  href="https://www.linkedin.com/in/arunashree-s-ai-mlassociate/"
                  className="pill-link"
                  target="_blank"
                >
                  in · linkedin
                </a>
                <a
                  href="https://github.com/arunashree2002"
                  className="pill-link"
                  target="_blank"
                >
                  𝚐 · github
                </a>
              </div>
            </div>
            <div>
              <div className="meta-label">location</div>
              <div className="meta-value">india · open to hybrid &amp; remote</div>
            </div>
            <div>
              <div className="meta-label">focus areas</div>
              <div className="chip-grid">
                <span className="chip">video annotation</span>
                <span className="chip">object detection</span>
                <span className="chip">cnn &amp; computer vision</span>
                <span className="chip">data validation</span>
                <span className="chip">ml-ready datasets</span>
                <span className="chip">dashboards &amp; reports</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
