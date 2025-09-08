import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Import all product images
import chainGold from '../assets/chain-gold.jpg';
import ringGold from '../assets/ring-gold.jpg';
import earringsGold from '../assets/earrings-gold.jpg';
import necklaceGold from '../assets/necklace-gold.jpg';
import braceletGold from '../assets/bracelet-gold.jpg';
import nosepinGold from '../assets/nosepin-gold.jpg';
import banglesGold from '../assets/bangles-gold.jpg';
import mangalsutraGold from '../assets/mangalsutra-gold.jpg';
import payalGold from '../assets/payal-gold.jpg';

const AllCollections = () => {
  const allCollections = [
    { id: 'all', name: 'All Jewellery', image: ringGold, count: '500+' },
    { id: 'rings', name: 'Rings', image: ringGold, count: '120+' },
    { id: 'chains', name: 'Chains', image: chainGold, count: '80+' },
    { id: 'pendants', name: 'Pendants', image: necklaceGold, count: '60+' },
    { id: 'earrings', name: 'Earrings', image: earringsGold, count: '90+' },
    { id: 'necklaces', name: 'Necklaces', image: necklaceGold, count: '70+' },
    { id: 'bracelets', name: 'Bracelets', image: braceletGold, count: '40+' },
    { id: 'nose-pins', name: 'Nose Pins', image: nosepinGold, count: '25+' },
    { id: 'bangles', name: 'Bangles', image: banglesGold, count: '50+' },
    { id: 'mangalsutra', name: 'Mangalsutra', image: mangalsutraGold, count: '30+' },
    { id: 'wedding-collection', name: 'Wedding Collection', image: mangalsutraGold, count: '150+' },
    { id: 'gift-collection', name: 'Gift Collection', image: braceletGold, count: '100+' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Breadcrumbs */}
      <div className="bg-secondary/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="flex items-center text-muted-foreground hover:text-foreground transition-colors">
              <Home className="w-4 h-4 mr-1" />
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">All Collections</span>
          </nav>
        </div>
      </div>

      <main className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">All Collections</h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Explore our complete range of exquisite jewelry collections, crafted with precision and designed to perfection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {allCollections.map((collection) => (
              <Link
                key={collection.id}
                to={`/collections/${collection.id}`}
                className="group bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {collection.count}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">{collection.name}</h3>
                  <div className="flex items-center text-primary group-hover:text-primary/80 transition-colors">
                    <span className="mr-2">View Collection</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AllCollections;