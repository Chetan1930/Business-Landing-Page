import { Zap, Layers, Code2, HeadphonesIcon, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'We deliver projects on time without compromising quality. Agile methodology ensures rapid iteration.',
  },
  {
    icon: Layers,
    title: 'Scalable Architecture',
    description: 'Built to grow with your business. Our solutions handle increased load without breaking a sweat.',
  },
  {
    icon: Code2,
    title: 'Modern Technology Stack',
    description: 'We use the latest, battle-tested technologies. Your software stays current and maintainable.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Ongoing Support',
    description: 'Dedicated support and maintenance. We are invested in your long-term success.',
  },
];

const stats = [
  { value: '100%', label: 'Responsive' },
  { value: 'SEO', label: 'Optimized' },
  { value: 'Secure', label: 'Development' },
  { value: 'Performance', label: 'Focused' },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding">
      <div className="container-padding">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-sm font-medium text-primary-600 dark:text-primary-400 mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-white mb-4">
            Built for Success
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300">
            We combine technical expertise with business understanding to deliver solutions that truly make a difference.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12 lg:mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group glass-card p-6 text-center card-hover animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="glass-card p-6 lg:p-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="flex items-center justify-center gap-2 text-dark-600 dark:text-dark-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
