export default function PricingCard({
    name,
    price,
    features,
  }) {
    return (
      <div
        className="glass"
        style={{
          padding: "40px",
        }}
      >
        <h2>{name}</h2>
  
        <div
          style={{
            fontSize: "50px",
            fontWeight: "800",
            margin: "20px 0",
          }}
        >
          ${price}
        </div>
  
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            marginBottom: "30px",
          }}
        >
          {features.map((item) => (
            <span key={item}>✓ {item}</span>
          ))}
        </div>
  
        <button
          className="btn btn-primary"
          style={{
            width: "100%",
          }}
        >
          Choose Plan
        </button>
      </div>
    );
  }