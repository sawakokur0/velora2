import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,.08)",
        marginTop: "100px",
        padding: "80px 0",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "2fr 1fr 1fr 1fr",
            gap: "40px",
          }}
        >
          <div>
            <h2
              style={{
                marginBottom: "20px",
                fontSize: "32px",
              }}
            >
              Velora
            </h2>

            <p
              style={{
                color: "var(--muted)",
                maxWidth: "350px",
              }}
            >
              Modern international payments for
              individuals and businesses.
            </p>
          </div>

          <div>
            <h4>Company</h4>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginTop: "15px",
              }}
            >
              <Link to="/about">About</Link>
              <Link to="/pricing">Pricing</Link>
            </div>
          </div>

          <div>
            <h4>Product</h4>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginTop: "15px",
              }}
            >
              <Link to="/transfer">Transfer</Link>
              <Link to="/signup">Accounts</Link>
            </div>
          </div>

          <div>
            <h4>Legal</h4>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginTop: "15px",
              }}
            >
              <span>Privacy</span>
              <span>Terms</span>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: "60px",
            color: "var(--muted)",
          }}
        >
          © 2026 Velora. All rights reserved.
        </div>
      </div>
    </footer>
  );
}