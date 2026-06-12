import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import PricingCard from "../components/PricingCard";

export default function Home() {
  const features = [
    {
      title: "Fast Transfers",
      description:
        "Send money globally in seconds with real-time tracking."
    },
    {
      title: "Multi Currency",
      description:
        "Hold and exchange multiple currencies instantly."
    },
    {
      title: "Low Fees",
      description:
        "Transparent pricing with no hidden costs."
    },
    {
      title: "Business Accounts",
      description:
        "Manage global payments for your company."
    },
    {
      title: "Advanced Security",
      description:
        "Bank-grade encryption and fraud prevention."
    },
    {
      title: "24/7 Support",
      description:
        "Dedicated support whenever you need help."
    }
  ];

  return (
    <>
      <Navbar />

      <Hero />

      <section className="section">
        <div className="container">
          <h2
            style={{
              textAlign: "center",
              marginBottom: "50px",
              fontSize: "42px"
            }}
          >
            Why Choose Velora
          </h2>

          <div className="grid-3">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2
            style={{
              textAlign: "center",
              marginBottom: "50px",
              fontSize: "42px"
            }}
          >
            Pricing Plans
          </h2>

          <div className="grid-3">
            <PricingCard
              name="Starter"
              price="0"
              features={[
                "Basic transfers",
                "1 account",
                "Email support"
              ]}
            />

            <PricingCard
              name="Business"
              price="19"
              features={[
                "Unlimited transfers",
                "Multi-currency",
                "Priority support"
              ]}
            />

            <PricingCard
              name="Enterprise"
              price="99"
              features={[
                "Custom integrations",
                "Dedicated manager",
                "Premium support"
              ]}
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}