import { ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'Restaurant Management System',
    description: 'A complete restaurant management platform with order processing, inventory tracking, and real-time analytics. Increased operational efficiency by 40%.',
    image: 'https://images.pexels.com/photos/6270662/pexels-photo-6270662.jpeg?auto=compress&w=800&q=80',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    title: 'Inventory Management Software',
    description: 'Automated inventory tracking with barcode scanning, low-stock alerts, and supplier integration. Reduced stock discrepancies by 95%.',
    image: 'https://images.pexels.com/photos/667829/pexels-photo-667829.jpeg?auto=compress&w=800&q=80',
    technologies: ['Django', 'TypeScript', 'Redis', 'Docker'],
  },
  {
    title: 'Company Portfolio Website',
    description: 'A modern, SEO-optimized portfolio website with smooth animations and exceptional performance scores across all metrics.',
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&w=800&q=80',
    technologies: ['Next.js', 'Tailwind CSS', 'Vercel'],
  },
  {
    title: 'Appointment Booking Platform',
    description: 'Online booking system with calendar integration, automated reminders, and payment processing. Serving 500+ clients monthly.',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&w=800&q=80',
    technologies: ['React', 'Django REST', 'Stripe', 'PostgreSQL'],
  },
];

export default function Portfolio() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="portfolio" className="section-padding bg-dark-50 dark:bg-dark-900/50">
      <div className="container-padding">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-sm font-medium text-primary-600 dark:text-primary-400 mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-white mb-4">
            Work That Speaks
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300">
            Real projects delivering real results. See how we have helped businesses transform their ideas into successful products.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group glass-card overflow-hidden card-hover animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                  <button className="flex-1 btn-secondary text-sm py-2">
                    View Case Study
                  </button>
                  <button className="flex-1 btn-primary text-sm py-2">
                    Live Demo
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-dark-600 dark:text-dark-300 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10 lg:mt-12">
          <button onClick={scrollToContact} className="btn-primary group">
            Start Your Project
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
