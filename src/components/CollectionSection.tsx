import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import chainGold from '../assets/chain-gold.jpg';
import ringGold from '../assets/ring-gold.jpg';
import earringsGold from '../assets/earrings-gold.jpg';
import necklaceGold from '../assets/necklace-gold.jpg';
import braceletGold from '../assets/bracelet-gold.jpg';

const CollectionSection = () => {
  const collections = [
    {
      id: 'rings',
      name: 'Rings',
      image: ringGold,
      description: 'Elegant rings for every occasion'
    },
    {
      id: 'chains',
      name: 'Chains',
      image: chainGold,
      description: 'Beautiful chains in gold & silver'
    },
    {
      id: 'earrings',
      name: 'Earrings',
      image: earringsGold,
      description: 'Stunning earrings collection'
    },
    {
      id: 'necklaces',
      name: 'Necklaces',
      image: necklaceGold,
      description: 'Premium necklaces with pendants'
    },
    {
      id: 'bracelets',
      name: 'Bracelets',
      image: braceletGold,
      description: 'Exquisite bracelets collection'
    }
  ];

  return (
    <section id="collections" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Our Collections</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our exquisite range of jewelry crafted with precision and passion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              to={`/collections/${collection.id}`}
              className="group bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">{collection.name}</h3>
                <p className="text-muted-foreground mb-4">{collection.description}</p>
                <div className="flex items-center text-primary group-hover:text-primary/80 transition-colors">
                  <span className="mr-2">Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
          
          <Link
            to="/collections"
            className="group bg-gradient-to-br from-primary to-primary/80 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex items-center justify-center"
          >
            <div className="text-center p-8">
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">View All</h3>
              <p className="text-primary-foreground/80 mb-6">10+ Categories</p>
              <div className="flex items-center justify-center text-primary-foreground group-hover:text-primary-foreground/80 transition-colors">
                <span className="mr-2">Browse All</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;