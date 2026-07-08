import { Globe, AppWindow, LayoutDashboard, Server, Cog, ShieldCheck, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Business Websites',
    description: 'Professional, SEO-optimized websites that convert visitors into customers. Fast, responsive, and tailored to your brand.',
  },
  {
    icon: AppWindow,
    title: 'Web Applications',
    description: 'Custom web applications that streamline your operations. From internal tools to customer-facing platforms.',
  },
  {
    icon: LayoutDashboard,
    title: 'Custom Admin Dashboards',
    description: 'Powerful dashboards that give you real-time insights into your business data. Beautiful, intuitive, and actionable.',
  },
  {
    icon: Server,
    title: 'API Development',
    description: 'Robust REST and GraphQL APIs that power your applications. Secure, scalable, and well-documented.',
  },
  {
    icon: Cog,
    title: 'Business Automation',
    description: 'Automate repetitive tasks and workflows. Save time, reduce errors, and focus on what matters.',
  },
  {
    icon: ShieldCheck,
    title: 'Website Maintenance & Hosting',
    description: 'Reliable hosting, security updates, and ongoing support. We keep your site running at peak performance.',
  },
];

export default function Services() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="section-padding bg-dark-50 dark:bg-dark-900/50">
      <div className="container-padding">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-sm font-medium text-primary-600 dark:text-primary-400 mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-white mb-4">
            Solutions That Drive Results
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300">
            From concept to deployment, we deliver custom software solutions that help your business thrive in the digital age.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group glass-card p-6 lg:p-8 card-hover animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-dark-600 dark:text-dark-300 mb-6 leading-relaxed">
                {service.description}
              </p>
              <button
                onClick={scrollToContact}
                className="inline-flex items-center text-sm font-medium text-primary-600 dark:text-primary-400 group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors"
              >
                Learn More
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
