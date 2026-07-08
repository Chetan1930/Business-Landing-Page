import { ArrowRight, Layers, Database, Server, Cloud, Cpu, Code } from 'lucide-react';

const COMPANY_NAME = 'Your Studio Name';

const trustBadges = [
  { name: 'Full-Stack Development', icon: Layers },
  { name: 'React', icon: Code },
  { name: 'Django', icon: Server },
  { name: 'Node.js', icon: Cpu },
  { name: 'AWS', icon: Cloud },
  { name: 'PostgreSQL', icon: Database },
];

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-primary-700/5 dark:from-primary-500/10 dark:via-transparent dark:to-primary-900/10" />

      {/* Animated background elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary-700/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />

      <div className="container-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                Available for new projects
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark-900 dark:text-white leading-tight mb-6 animate-slide-up">
              Custom Software That{' '}
              <span className="gradient-text">Helps Your Business Grow.</span>
            </h1>

            <p className="text-lg sm:text-xl text-dark-600 dark:text-dark-300 mb-8 animate-slide-up animation-delay-100">
              We design and build modern websites, business applications, dashboards, and automation solutions for startups and local businesses.
            </p>

            <div className="flex flex-wrap gap-4 mb-10 animate-slide-up animation-delay-200">
              <button onClick={scrollToContact} className="btn-primary group">
                Book a Free Consultation
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={scrollToPortfolio} className="btn-secondary">
                View Our Work
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 animate-slide-up animation-delay-300">
              {trustBadges.map((badge, index) => (
                <div
                  key={badge.name}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-100 dark:bg-dark-800 border border-dark-200 dark:border-dark-700"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <badge.icon className="w-4 h-4 text-primary-500" />
                  <span className="text-sm font-medium text-dark-700 dark:text-dark-200">
                    {badge.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Dashboard illustration */}
          <div className="hidden lg:block relative">
            <div className="relative w-full aspect-square animate-float">
              {/* Main dashboard card */}
              <div className="absolute inset-0 glass-card p-6 rotate-3 hover:rotate-0 transition-transform duration-500">
                {/* Header bar */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <div className="flex-1 h-6 rounded bg-dark-200 dark:bg-dark-700 ml-4" />
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-dark-100 dark:bg-dark-800 rounded-xl p-4">
                    <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center mb-2">
                      <Cpu className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-dark-900 dark:text-white">2.4k</div>
                    <div className="text-sm text-dark-500 dark:text-dark-400">Users</div>
                  </div>
                  <div className="bg-dark-100 dark:bg-dark-800 rounded-xl p-4">
                    <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center mb-2">
                      <Database className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-dark-900 dark:text-white">98%</div>
                    <div className="text-sm text-dark-500 dark:text-dark-400">Uptime</div>
                  </div>
                </div>

                {/* Chart area */}
                <div className="bg-dark-100 dark:bg-dark-800 rounded-xl p-4 h-32 flex items-end gap-2">
                  {[40, 65, 45, 80, 55, 90, 70, 85].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t gradient-bg opacity-80"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Floating code card */}
              <div className="absolute -left-8 top-1/4 glass-card p-4 w-48 -rotate-6 hover:rotate-0 transition-transform duration-500 animate-float animation-delay-1000">
                <pre className="text-xs font-mono text-dark-600 dark:text-dark-300">
                  <code>{`function build() {
  return {
    quality: 'high',
    speed: 'fast',
    support: 24/7
  };
}`}</code>
                </pre>
              </div>

              {/* Floating notification card */}
              <div className="absolute -right-4 bottom-1/4 glass-card p-4 w-56 rotate-6 hover:rotate-0 transition-transform duration-500 animate-float animation-delay-2000">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                    <Server className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-dark-900 dark:text-white text-sm">
                      Deployment
                    </div>
                    <div className="text-xs text-green-500 font-medium">
                      Successful
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <div className="w-6 h-10 rounded-full border-2 border-dark-400 dark:border-dark-600 flex items-start justify-center p-2">
          <div className="w-1 h-2 rounded-full bg-dark-400 dark:bg-dark-600 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
