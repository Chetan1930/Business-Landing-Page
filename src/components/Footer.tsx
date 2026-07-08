import { Code2, Github, Linkedin, Twitter } from 'lucide-react';

const COMPANY_NAME = 'Your Studio Name';

const quickLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Process', href: '#process' },
  { name: 'Tech Stack', href: '#tech' },
  { name: 'Contact', href: '#contact' },
];

const services = [
  'Business Websites',
  'Web Applications',
  'Custom Dashboards',
  'API Development',
  'Business Automation',
  'Maintenance & Hosting',
];

const socialLinks = [
  { name: 'GitHub', icon: Github, href: 'https://github.com/yourstudio' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/yourstudio' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/yourstudio' },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-dark-900 dark:bg-dark-950 text-dark-300 py-12 lg:py-16">
      <div className="container-padding">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-lg text-white">{COMPANY_NAME}</span>
            </a>
            <p className="text-dark-400 text-sm leading-relaxed mb-6">
              Building modern software solutions that help businesses grow. From concept to launch, we deliver excellence.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-dark-800 hover:bg-primary-500 flex items-center justify-center transition-colors duration-300"
                  aria-label={link.name}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm text-dark-400 hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => handleNavClick('#services')}
                    className="text-sm text-dark-400 hover:text-primary-400 transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-dark-400">
              <li>
                <a href="mailto:hello@yourstudio.com" className="hover:text-primary-400 transition-colors">
                  hello@yourstudio.com
                </a>
              </li>
              <li>
                <a href="tel:+15551234567" className="hover:text-primary-400 transition-colors">
                  +1 (555) 123-4567
                </a>
              </li>
              <li>San Francisco, CA</li>
            </ul>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="inline-block mt-4 btn-primary text-sm"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-dark-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-dark-500">
            <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
