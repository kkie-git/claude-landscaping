import { FaShieldHalved, FaStar, FaLeaf } from "react-icons/fa6";
import Container from "./Container";
import Button from "./Button";
import LazyImage from "./LazyImage";

const trustIndicators = [
  { icon: FaShieldHalved, label: "Licensed & Insured" },
  { icon: FaStar, label: "4.9/5 from 600+ reviews" },
  { icon: FaLeaf, label: "Eco-friendly practices" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-forest-950">
      <LazyImage
        src="https://images.unsplash.com/photo-1560184611-ff3e53f00e8f?auto=format&fit=crop&w=2000&q=80"
        alt="Beautifully landscaped modern home with lush green lawn and mature trees"
        wrapperClassName="absolute inset-0 h-full w-full"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/70 to-forest-950/40" aria-hidden="true" />

      <Container className="relative flex min-h-[85vh] flex-col justify-center gap-8 py-24 sm:py-32">
        <div className="max-w-2xl animate-fade-up">
          <span className="inline-block rounded-full bg-forest-800/60 px-4 py-1.5 text-sm font-semibold text-forest-100 ring-1 ring-forest-400/40">
            Serving the Greater Metro Area for 18+ Years
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            A landscape that works as hard as you do.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-forest-100 sm:text-xl">
            Evergreen Landscaping designs, builds, and maintains premium outdoor spaces for
            homeowners who expect reliability, craftsmanship, and results — season after season.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="#contact" variant="primary" className="text-base">
              Get Your Free Estimate
            </Button>
            <Button href="#services" variant="outline" className="border-white text-white hover:bg-white hover:text-forest-900">
              Explore Our Services
            </Button>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
            {trustIndicators.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 text-sm font-medium text-forest-50">
                <Icon className="h-5 w-5 text-earth-300" aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
