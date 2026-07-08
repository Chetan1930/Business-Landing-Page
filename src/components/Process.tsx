import { Phone, ClipboardList, Palette, Code, TestTube, Rocket } from 'lucide-react';

const steps = [
  {
    icon: Phone,
    title: 'Discovery Call',
    description: 'We discuss your goals, requirements, and vision. This helps us understand exactly what you need.',
  },
  {
    icon: ClipboardList,
    title: 'Planning',
    description: 'Detailed project roadmap, timeline, and technology decisions. Everything is documented and approved.',
  },
  {
    icon: Palette,
    title: 'Design',
    description: 'Wireframes and visual designs that match your brand. You see the product before we build it.',
  },
  {
    icon: Code,
    title: 'Development',
    description: 'Iterative development with regular updates. You can track progress and provide feedback anytime.',
  },
  {
    icon: TestTube,
    title: 'Testing',
    description: 'Comprehensive quality assurance. We ensure every feature works flawlessly before launch.',
  },
  {
    icon: Rocket,
    title: 'Launch',
    description: 'Smooth deployment with zero downtime. Training, documentation, and ongoing support included.',
  },
];

export default function Process() {
  return (
    <section id="process" className="section-padding">
      <div className="container-padding">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-sm font-medium text-primary-600 dark:text-primary-400 mb-4">
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-white mb-4">
            How We Build
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300">
            A proven process that delivers results. From initial concept to successful launch and beyond.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-800" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Step number */}
                <div className="hidden lg:flex absolute -top-12 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full gradient-bg items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/25 z-10">
                  {index + 1}
                </div>

                {/* Card */}
                <div className="glass-card p-6 text-center card-hover h-full">
                  <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 lg:-mt-12">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 font-semibold text-sm mb-3">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-dark-600 dark:text-dark-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
