const posts = [
  {
    title: "What I Learned from Working with Video Annotation Data",
    date: "2025-01-10",
    tags: ["datasets", "annotation", "ml"],
    summary:
      "Thoughts on what makes a good annotation guideline, how to keep consistency across annotators, and why edge cases matter.",
  },
  {
    title: "Explaining CNNs in Simple Language",
    date: "2024-12-02",
    tags: ["cnn", "deep learning", "teaching"],
    summary:
      "How I talk about convolution, filters, and feature maps when helping others understand CNNs for the first time.",
  },
  {
    title: "From Frontend Intern to ML Data Associate",
    date: "2024-10-15",
    tags: ["career", "frontend", "ml"],
    summary:
      "My journey from building UI components to working full-time on ML data and why both perspectives help me collaborate better.",
  },
];

export default function BlogPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <div className="page-kicker">learning log</div>
          <h2 className="page-title">notes from the journey.</h2>
        </div>
        <p className="page-subtitle">
          Short reflections on working with ML datasets, teaching others, and
          building projects that connect theory with practice.
        </p>
      </div>

      <section className="section">
        <div className="section-title">recent posts</div>
        <div className="blog-list">
          {posts.map((post) => (
            <article key={post.title} className="blog-item">
              <div className="blog-title">{post.title}</div>
              <div className="blog-meta">
                {post.date} · {post.tags.join(" · ")}
              </div>
              <div className="blog-body">{post.summary}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
