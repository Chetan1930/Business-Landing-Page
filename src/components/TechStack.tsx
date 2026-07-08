import { Monitor, Server, Database, Cloud } from 'lucide-react';

const techCategories = [
  {
    icon: Monitor,
    title: 'Frontend',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    icon: Server,
    title: 'Backend',
    technologies: ['Django', 'Django REST Framework', 'Node.js', 'Express'],
  },
  {
    icon: Database,
    title: 'Database',
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    icon: Cloud,
    title: 'Cloud',
    technologies: ['AWS', 'Docker', 'Nginx', 'GitHub Actions'],
  },
];

export default function TechStack() {
  return (
    <section id="tech" className="section-padding bg-dark-50 dark:bg-dark-900/50">
      <div className="container-padding">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-sm font-medium text-primary-600 dark:text-primary-400 mb-4">
            Technology Stack
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-white mb-4">
            Modern Tools, Robust Solutions
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300">
            We carefully select technologies that are proven, scalable, and maintainable. Your software is built to last.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {techCategories.map((category, index) => (
            <div
              key={category.title}
              className="glass-card p-6 lg:p-8 card-hover animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mb-6">
                <category.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-200 text-sm font-medium hover:bg-primary-500/10 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
