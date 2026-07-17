import Container from "./Container";
import SectionHeading from "./SectionHeading";
import LazyImage from "./LazyImage";
import { services } from "../data/services";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-white py-24 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          headingId="services-heading"
          eyebrow="What We Do"
          title="Full-service landscaping, done right."
          description="From weekly maintenance to full-scale outdoor renovations, our licensed crews handle every part of your landscape."
        />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest-100 transition-shadow duration-300 hover:shadow-lg"
              >
                <LazyImage
                  src={service.image}
                  alt={service.imageAlt}
                  wrapperClassName="h-52 w-full"
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col gap-3 p-7">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-forest-900">{service.title}</h3>
                  <p className="text-base text-forest-700">{service.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
