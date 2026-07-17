import Container from "./Container";
import SectionHeading from "./SectionHeading";
import LazyImage from "./LazyImage";
import { whyChooseUs } from "../data/whyChooseUs";

export default function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-us-heading" className="bg-white py-24 sm:py-28">
      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <SectionHeading
            headingId="why-us-heading"
            align="left"
            eyebrow="Why Choose Evergreen"
            title="Peace of mind, built into every visit."
          />

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-earth-100 text-earth-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-forest-900">{item.title}</h3>
                    <p className="mt-1 text-base text-forest-700">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <LazyImage
          src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80"
          alt="Landscaping crew working together to install plants in a residential garden"
          wrapperClassName="h-80 w-full overflow-hidden rounded-3xl sm:h-[28rem]"
          className="h-full w-full object-cover"
        />
      </Container>
    </section>
  );
}
