import { useParams, Link } from 'react-router-dom';
import { Home, Share2, MessageCircle, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Import product images
import chainGold from '../assets/chain-gold.jpg';
import ringGold from '../assets/ring-gold.jpg';
import earringsGold from '../assets/earrings-gold.jpg';
import necklaceGold from '../assets/necklace-gold.jpg';

const ProductDetail = () => {
  const { id } = useParams();

  // Sample product data
  const products = {
    '1': {
      name: 'Classic Gold Ring',
      price: 25000,
      image: ringGold,
      material: 'Gold',
      description: 'Exquisite classic gold ring crafted with precision and elegance. Perfect for special occasions and daily wear.',
      specifications: {
        'Material': '18K Gold',
        'Weight': '5.2 grams',
        'Purity': '750 Hallmarked',
        'Size': 'Adjustable (14-18)',
        'Warranty': 'Lifetime'
      },
      category: 'rings'
    },
    '5': {
      name: 'Gold Chain Necklace',
      price: 35000,
      image: chainGold,
      material: 'Gold',
      description: 'Beautiful gold chain necklace with intricate design. A perfect blend of traditional and modern craftsmanship.',
      specifications: {
        'Material': '22K Gold',
        'Weight': '8.5 grams',
        'Length': '18 inches',
        'Purity': '916 Hallmarked',
        'Clasp': 'Secure Lock',
        'Warranty': 'Lifetime'
      },
      category: 'chains'
    },
    '9': {
      name: 'Gold Drop Earrings',
      price: 18000,
      image: earringsGold,
      material: 'Gold',
      description: 'Elegant gold drop earrings that add a touch of sophistication to any outfit.',
      specifications: {
        'Material': '18K Gold',
        'Weight': '4.2 grams (pair)',
        'Style': 'Drop Design',
        'Purity': '750 Hallmarked',
        'Closure': 'Post & Butterfly',
        'Warranty': 'Lifetime'
      },
      category: 'earrings'
    },
    '12': {
      name: 'Gold Pendant Necklace',
      price: 42000,
      image: necklaceGold,
      material: 'Gold',
      description: 'Stunning gold pendant necklace featuring a beautiful pendant design.',
      specifications: {
        'Material': '22K Gold',
        'Weight': '12.3 grams',
        'Chain Length': '20 inches',
        'Pendant Size': '1.5 x 2 inches',
        'Purity': '916 Hallmarked',
        'Warranty': 'Lifetime'
      },
      category: 'necklaces'
    }
  };

  const product = products[id as keyof typeof products];

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
          <Link to="/" className="text-primary hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleWhatsAppInquiry = () => {
    const message = `Hi, I'm interested in ${product.name} (₹${product.price.toLocaleString()}). Can you provide more details?`;
    const whatsappUrl = `https://wa.me/919737651506?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out this beautiful ${product.name} at Shreeji Jewellers`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Product link copied to clipboard!');
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If not on the main page, redirect to main page with contact section
      window.location.href = '/#contact';
    }
  };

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
            <Link to="/collections" className="text-muted-foreground hover:text-foreground transition-colors">
              Collections
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link to={`/collections/${product.category}`} className="text-muted-foreground hover:text-foreground transition-colors">
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <main className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{product.name}</h1>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-3xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Specifications</h3>
                <div className="bg-card rounded-lg p-6">
                  <div className="space-y-3">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
                        <span className="text-muted-foreground">{key}:</span>
                        <span className="text-foreground font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-4">
                <button
                  onClick={scrollToContact}
                  className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Inquiry Now
                </button>
                
                <button
                  onClick={handleWhatsAppInquiry}
                  className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Inquiry
                </button>
              </div>

              {/* Trust Badges */}
              <div className="bg-secondary/30 rounded-lg p-6">
                <h4 className="font-semibold text-foreground mb-4">Shreeji Jewellers Assurance</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-muted-foreground">Purity Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-muted-foreground">Lifetime Maintenance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-muted-foreground">100% Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-muted-foreground">Lifetime Exchange</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProductDetail;