import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { problems } from "../data/problems";

export default function ProblemSection() {
  return (
    <section aria-labelledby="problem-heading" className="bg-forest-50 py-24 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          headingId="problem-heading"
          eyebrow="Sound familiar?"
          title="Landscaping shouldn't feel like a gamble."
          description="Most homeowners have been burned by unreliable landscapers before finding us. Here's what we hear most."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.id}
                className="animate-fade-up rounded-2xl bg-white p-7 shadow-sm ring-1 ring-forest-100 transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-earth-100 text-earth-600">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-forest-900">{problem.title}</h3>
                <p className="mt-2 text-base text-forest-700">{problem.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
