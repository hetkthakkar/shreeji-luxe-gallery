import { Award, Shield, RefreshCw, CheckCircle } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    { number: '25+', label: 'Years of Excellence' },
    { number: '10,000+', label: 'Happy Customers' },
    { number: '500+', label: 'Unique Designs' },
    { number: '100%', label: 'Certified Quality' }
  ];

  const assurances = [
    {
      icon: Shield,
      title: 'Purity Guarantee',
      description: 'All our jewelry comes with certified purity guarantee'
    },
    {
      icon: RefreshCw,
      title: 'Lifetime Maintenance',
      description: 'Free lifetime maintenance and cleaning services'
    },
    {
      icon: CheckCircle,
      title: '100% Certified',
      description: 'Every piece is hallmarked and certified for authenticity'
    },
    {
      icon: Award,
      title: 'Lifetime Exchange',
      description: 'Exchange your jewelry anytime with transparent pricing'
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">About Shreeji Jewellers</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Crafting Dreams Since 1998
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">Our Story</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Established in 1998, Shreeji Jewellers has been a trusted name in Vadodara's jewelry industry for over two decades. 
              We have built our reputation on the foundation of quality, trust, and exceptional craftsmanship.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Our journey began with a simple vision: to create beautiful jewelry that tells a story and celebrates life's 
              precious moments. Today, we continue to uphold this vision with our extensive collection of gold, silver, 
              and 925 sterling silver jewelry.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Located in the heart of Vadodara at Akshardham Shopping Center, we invite you to experience the magic 
              of fine jewelry in our modern showroom.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-card p-6 rounded-lg text-center shadow-lg">
                <h4 className="text-3xl font-bold text-primary mb-2">{stat.number}</h4>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shreeji Jewellers Assurance */}
        <div>
          <h3 className="text-2xl font-semibold text-foreground text-center mb-12">Shreeji Jewellers Assurance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {assurances.map((assurance, index) => {
              const IconComponent = assurance.icon;
              return (
                <div key={index} className="bg-card p-6 rounded-lg text-center shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">{assurance.title}</h4>
                  <p className="text-muted-foreground text-sm">{assurance.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;