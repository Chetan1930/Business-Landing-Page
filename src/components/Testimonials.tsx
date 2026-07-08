import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CEO',
    company: 'Fresh Bites Restaurant',
    image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&w=200&q=80',
    rating: 5,
    review: 'The restaurant management system transformed our operations. Orders are processed instantly, inventory is always accurate, and the analytics help us make smarter decisions. Our staff loves how easy it is to use.',
  },
  {
    name: 'Michael Chen',
    role: 'Operations Director',
    company: 'TechSupply Co.',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&w=200&q=80',
    rating: 5,
    review: 'We have reduced inventory discrepancies by 95% with the new system. The automation features save us hours every week. The team was professional, delivered on time, and the support has been exceptional.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Founder',
    company: 'StyleSpace Studio',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&w=200&q=80',
    rating: 5,
    review: 'Our booking platform handles everything seamlessly. Clients love the ease of scheduling, and we love the automated reminders. It has helped us grow from 200 to over 500 monthly appointments.',
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding">
      <div className="container-padding">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-sm font-medium text-primary-600 dark:text-primary-400 mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-white mb-4">
            What Clients Say
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300">
            Real feedback from businesses we have helped grow. Their success is our success.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className="glass-card p-6 lg:p-8 card-hover relative animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary-500/10" />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <h3 className="font-semibold text-dark-900 dark:text-white">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-dark-500 dark:text-dark-400">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                {testimonial.review}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
