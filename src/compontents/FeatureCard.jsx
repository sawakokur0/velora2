export default function FeatureCard({
    title,
    description,
  }) {
    return (
      <div
        className="glass"
        style={{
          padding: "30px",
        }}
      >
        <h3
          style={{
            marginBottom: "15px",
          }}
        >
          {title}
        </h3>
  
        <p
          style={{
            color: "var(--muted)",
            lineHeight: 1.7,
          }}
        >
          {description}
        </p>
      </div>
    );
  }