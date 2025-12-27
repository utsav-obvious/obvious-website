/**
 * Homepage
 * Route: /
 * Testing the design system setup
 */

export default function HomePage() {
  return (
    <main
      style={{
        backgroundColor: "var(--color-bg-primary)",
        color: "var(--color-text-primary)",
        minHeight: "100vh",
        padding: "var(--space-5xl) var(--space-lg)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <h1 className="display" style={{ marginBottom: "var(--space-xl)" }}>
          Obvious AI
        </h1>

        <p
          className="body-lg"
          style={{
            color: "var(--color-text-secondary)",
            marginBottom: "var(--space-2xl)",
          }}
        >
          Testing the design system setup
        </p>

        <div
          style={{
            display: "grid",
            gap: "var(--space-lg)",
            marginTop: "var(--space-3xl)",
          }}
        >
          {/* Color Test */}
          <section
            style={{
              backgroundColor: "var(--color-bg-card)",
              padding: "var(--space-xl)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <h2 className="h2" style={{ marginBottom: "var(--space-md)" }}>
              Design System Test
            </h2>

            <div style={{ display: "flex", gap: "var(--space-md)", flexWrap: "wrap" }}>
              <div
                style={{
                  backgroundColor: "var(--color-accent-primary)",
                  padding: "var(--space-md)",
                  borderRadius: "var(--radius-md)",
                  minWidth: "120px",
                  textAlign: "center",
                }}
              >
                <div className="body-sm">Accent Primary</div>
              </div>
              <div
                style={{
                  backgroundColor: "var(--color-accent-secondary)",
                  padding: "var(--space-md)",
                  borderRadius: "var(--radius-md)",
                  minWidth: "120px",
                  textAlign: "center",
                }}
              >
                <div className="body-sm">Accent Secondary</div>
              </div>
            </div>
          </section>

          {/* Typography Test */}
          <section
            style={{
              backgroundColor: "var(--color-bg-card)",
              padding: "var(--space-xl)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <h2 className="h2" style={{ marginBottom: "var(--space-md)" }}>
              Typography
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
              <div className="display">Display Text</div>
              <div className="h1">Heading 1</div>
              <div className="h2">Heading 2</div>
              <div className="h3">Heading 3</div>
              <div className="body-lg">Body Large</div>
              <div className="body">Body Text</div>
              <div className="body-sm" style={{ color: "var(--color-text-secondary)" }}>
                Body Small (Secondary)
              </div>
              <div className="caption" style={{ color: "var(--color-text-muted)" }}>
                Caption Text (Muted)
              </div>
            </div>
          </section>

          {/* Spacing Test */}
          <section
            style={{
              backgroundColor: "var(--color-bg-card)",
              padding: "var(--space-xl)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <h2 className="h2" style={{ marginBottom: "var(--space-md)" }}>
              Spacing Scale
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
              {["xs", "sm", "md", "lg", "xl", "2xl", "3xl"].map((size) => (
                <div key={size} style={{ display: "flex", alignItems: "center", gap: "var(--space-md)" }}>
                  <div className="body-sm" style={{ minWidth: "60px" }}>
                    {size}:
                  </div>
                  <div
                    style={{
                      height: `var(--space-${size})`,
                      backgroundColor: "var(--color-accent-primary)",
                      borderRadius: "var(--radius-sm)",
                      minWidth: "100px",
                    }}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
