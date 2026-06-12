import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />

      <section className="section">
        <div className="container">
          <h1
            style={{
              fontSize: "64px",
              marginBottom: "30px"
            }}
          >
            About Velora
          </h1>

          <p
            style={{
              maxWidth: "900px",
              color: "var(--muted)",
              lineHeight: "1.8"
            }}
          >
            Velora is a modern global payment platform
            designed to simplify international money
            transfers for individuals and businesses.

            Our mission is to make cross-border payments
            transparent, secure and fast.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}