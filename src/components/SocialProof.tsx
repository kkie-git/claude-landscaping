import { FaStar, FaQuoteLeft } from "react-icons/fa6";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import BeforeAfterCard from "./BeforeAfterCard";
import { testimonials } from "../data/testimonials";
import { stats } from "../data/stats";
import { galleryItems } from "../data/gallery";

export default function SocialProof() {
  return (
    <section id="gallery" aria-labelledby="social-proof-heading" className="bg-forest-950 py-24 sm:py-28">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          headingId="social-proof-heading"
          eyebrow="Trusted by Homeowners"
          title="Results our clients love."
          light
        />

        <dl className="grid grid-cols-2 gap-8 border-y border-forest-800 py-10 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center text-center">
              <dt className="order-2 mt-1 text-sm font-medium text-forest-200">{stat.label}</dt>
              <dd className="order-1 font-display text-3xl font-semibold text-white sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div>
          <h3 className="mb-8 text-center text-2xl font-semibold text-white">What our clients say</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.id}
                className="flex flex-col gap-4 rounded-2xl bg-forest-900 p-7 ring-1 ring-forest-800"
              >
                <FaQuoteLeft className="h-6 w-6 text-earth-400" aria-hidden="true" />
                <blockquote className="flex-1 text-base text-forest-100">
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                </blockquote>
                <div
                  className="flex gap-1 text-earth-400"
                  role="img"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <FaStar key={i} className="h-4 w-4" aria-hidden="true" />
                  ))}
                </div>
                <figcaption className="text-sm font-semibold text-white">
                  {testimonial.name}
                  <span className="font-normal text-forest-300"> · {testimonial.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-8 text-center text-2xl font-semibold text-white">
            See the transformation
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {galleryItems.map((item) => (
              <BeforeAfterCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
