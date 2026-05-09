import ServiceCard from "../ui/ServiceCard";

const services = [
  {
    title: "Web Development",
    description: "Modern responsive websites.",
  },
  {
    title: "UI/UX Design",
    description: "Premium interface design.",
  },
  {
    title: "React Applications",
    description: "Fast scalable frontend apps.",
  },
];

function ServicesSection() {
  return (
    <section className="services">

      <div className="container">

        <div className="section-title">
          <h2>Our Services</h2>
          <p>Professional digital solutions.</p>
        </div>

        <div className="services-grid">

          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default ServicesSection;