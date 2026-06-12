import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TransferCalculator from "../components/TransferCalculator";

export default function Transfer() {
  return (
    <>
      <Navbar />

      <section className="section">
        <div className="container">
          <h1
            style={{
              textAlign: "center",
              fontSize: "64px",
              marginBottom: "60px"
            }}
          >
            Money Transfer
          </h1>

          <TransferCalculator />
        </div>
      </section>

      <Footer />
    </>
  );
}