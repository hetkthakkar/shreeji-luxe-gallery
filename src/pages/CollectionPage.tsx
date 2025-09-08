import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Home, Filter, SortAsc } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Import product images
import chainGold from '../assets/chain-gold.jpg';
import chainSilver from '../assets/chain-silver.jpg';
import ringGold from '../assets/ring-gold.jpg';
import ringSilver from '../assets/ring-silver.jpg';
import earringsGold from '../assets/earrings-gold.jpg';
import earringsSilver from '../assets/earrings-silver.jpg';
import necklaceGold from '../assets/necklace-gold.jpg';
import necklaceSilver from '../assets/necklace-silver.jpg';
import braceletGold from '../assets/bracelet-gold.jpg';
import braceletSilver from '../assets/bracelet-silver.jpg';

const CollectionPage = () => {
  const { category } = useParams();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedSort, setSelectedSort] = useState('newest');

  // Sample products data with actual images
  const getProducts = () => {
    const baseProducts = {
      rings: [
        { id: 1, name: 'Classic Gold Ring', price: 25000, image: ringGold, material: 'gold', tag: 'gold' },
        { id: 2, name: 'Silver Gemstone Ring', price: 8500, image: ringSilver, material: 'silver', tag: 'silver' },
        { id: 3, name: 'Premium Gold Ring', price: 45000, image: ringGold, material: 'gold', tag: 'sale', originalPrice: 50000 },
        { id: 4, name: 'Sterling Silver Ring', price: 6500, image: ringSilver, material: 'silver', tag: 'silver' }
      ],
      chains: [
        { id: 5, name: 'Gold Chain Necklace', price: 35000, image: chainGold, material: 'gold', tag: 'gold' },
        { id: 6, name: 'Silver Chain', price: 12000, image: chainSilver, material: 'silver', tag: 'silver' },
        { id: 7, name: 'Platinum Chain', price: 85000, image: chainGold, material: 'platinum', tag: 'platinum' },
        { id: 8, name: 'Gold Chain Special', price: 28000, image: chainGold, material: 'gold', tag: 'sale', originalPrice: 32000 }
      ],
      earrings: [
        { id: 9, name: 'Gold Drop Earrings', price: 18000, image: earringsGold, material: 'gold', tag: 'gold' },
        { id: 10, name: 'Silver Hoop Earrings', price: 7500, image: earringsSilver, material: 'silver', tag: 'silver' },
        { id: 11, name: 'Designer Gold Earrings', price: 22000, image: earringsGold, material: 'gold', tag: 'sale', originalPrice: 25000 }
      ],
      necklaces: [
        { id: 12, name: 'Gold Pendant Necklace', price: 42000, image: necklaceGold, material: 'gold', tag: 'gold' },
        { id: 13, name: 'Silver Statement Necklace', price: 15000, image: necklaceSilver, material: 'silver', tag: 'silver' }
      ],
      bracelets: [
        { id: 14, name: 'Gold Bracelet', price: 28000, image: braceletGold, material: 'gold', tag: 'gold' },
        { id: 15, name: 'Silver Charm Bracelet', price: 9500, image: braceletSilver, material: 'silver', tag: 'silver' }
      ]
    };

    return baseProducts[category as keyof typeof baseProducts] || [];
  };

  const products = getProducts();
  const filters = ['all', 'gold', 'silver', 'platinum', 'sale'];
  const sortOptions = [
    { value: 'newest', label: 'Newly Added' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'popular', label: 'Most Popular' }
  ];

  const filteredProducts = products.filter(product => {
    if (selectedFilter === 'all') return true;
    return product.tag === selectedFilter;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (selectedSort) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const categoryName = category?.charAt(0).toUpperCase() + category?.slice(1) || 'Products';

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
            <span className="text-foreground font-medium">{categoryName}</span>
          </nav>
        </div>
      </div>

      <main className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{categoryName} Collection</h1>
            <p className="text-muted-foreground text-lg">
              Discover our exquisite {categoryName.toLowerCase()} crafted with precision and elegance
            </p>
          </div>

          {/* Filter and Sort Bar */}
          <div className="flex flex-col md:flex-row gap-4 md:justify-between md:items-center mb-8 p-4 bg-card rounded-lg shadow-sm">
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Filter:</span>
              </div>
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedFilter === filter
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <SortAsc className="w-4 h-4 text-muted-foreground" />
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {sortedProducts.map((product) => (
              <div key={product.id} className="group bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${
                    product.tag === 'sale' 
                      ? 'bg-destructive text-destructive-foreground'
                      : product.tag === 'gold'
                      ? 'bg-yellow-500 text-white'
                      : product.tag === 'silver'
                      ? 'bg-gray-400 text-white'
                      : 'bg-purple-500 text-white'
                  }`}>
                    {product.tag.toUpperCase()}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
                    )}
                  </div>
                  <Link
                    to={`/product/${product.id}`}
                    className="block w-full bg-primary text-primary-foreground text-center py-2 rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CollectionPage;