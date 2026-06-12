import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PricingCard from "../components/PricingCard";

export default function Pricing() {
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
            Pricing
          </h1>

          <div className="grid-3">
            <PricingCard
              name="Starter"
              price="0"
              features={[
                "Basic transfers",
                "Email support",
                "Single account"
              ]}
            />

            <PricingCard
              name="Business"
              price="19"
              features={[
                "Unlimited transfers",
                "Priority support",
                "Multi-currency"
              ]}
            />

            <PricingCard
              name="Enterprise"
              price="99"
              features={[
                "Dedicated manager",
                "API access",
                "Custom integrations"
              ]}
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}