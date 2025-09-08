import { ShoppingBag, DollarSign, Wrench, Palette, Gift, Phone, MapPin } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: ShoppingBag,
      title: 'Buy',
      description: 'Premium quality jewelry with certified authenticity'
    },
    {
      icon: DollarSign,
      title: 'Sell',
      description: 'Get the best value for your gold and silver jewelry'
    },
    {
      icon: Wrench,
      title: 'Jewelry Repair & Restoration',
      description: 'Expert repair services to restore your precious pieces'
    },
    {
      icon: Palette,
      title: 'Custom Design',
      description: 'Create unique pieces tailored to your vision'
    },
    {
      icon: Gift,
      title: 'Gift Collection',
      description: 'Perfect gifts for your loved ones on special occasions'
    }
  ];

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive jewelry services tailored to meet all your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="bg-card p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* Custom Service CTA */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/20 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">Need a Service Made Just for You?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our expert team is ready to assist you with any jewelry needs. Contact us for personalized consultation and exceptional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={scrollToContact}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              <MapPin className="w-5 h-5" />
              Visit Our Showroom
            </button>
            <a
              href="tel:+919737651506"
              className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;