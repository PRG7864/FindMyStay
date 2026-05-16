import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Home as HomeIcon } from 'lucide-react';

const Home = () => {
  const featuredProperties = [
    {
      id: 1,
      name: 'Beachfront Villa',
      location: 'Malibu, California',
      price: 450,
      rating: 4.8,
      reviews: 128,
      image: 'https://source.unsplash.com/400x300/?villa,beach',
    },
    {
      id: 2,
      name: 'Mountain Cabin',
      location: 'Aspen, Colorado',
      price: 320,
      rating: 4.9,
      reviews: 256,
      image: 'https://source.unsplash.com/400x300/?cabin,mountain',
    },
    {
      id: 3,
      name: 'City Apartment',
      location: 'New York, NY',
      price: 280,
      rating: 4.7,
      reviews: 512,
      image: 'https://source.unsplash.com/400x300/?apartment,city',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-primary to-red-500 rounded-lg p-12 text-white"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Find Your Perfect Stay
        </h1>
        <p className="text-lg mb-8">
          Discover thousands of unique properties available for booking
        </p>
        <Link
          to="/properties"
          className="inline-block bg-white text-primary font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          Explore Properties
        </Link>
      </motion.section>

      {/* How It Works */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <MapPin className="w-12 h-12 text-primary" />,
              title: 'Search',
              description: 'Browse and search properties by location, price, and amenities',
            },
            {
              icon: <HomeIcon className="w-12 h-12 text-primary" />,
              title: 'Book',
              description: 'Select your dates and complete the booking with secure payment',
            },
            {
              icon: <Star className="w-12 h-12 text-primary" />,
              title: 'Review',
              description: 'Share your experience and help other travelers',
            },
          ].map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="text-center p-6"
            >
              <div className="mb-4 flex justify-center">{step.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8">Featured Properties</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
            >
              <div className="relative h-48 overflow-hidden bg-gray-200">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover hover:scale-110 transition duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{property.name}</h3>
                <p className="text-gray-600 flex items-center mb-2">
                  <MapPin size={16} className="mr-1" />
                  {property.location}
                </p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-primary">
                    ${property.price}/night
                  </span>
                  <div className="flex items-center">
                    <Star size={16} className="text-yellow-400 fill-current" />
                    <span className="ml-1 font-semibold">{property.rating}</span>
                    <span className="text-gray-600 ml-1">({property.reviews})</span>
                  </div>
                </div>
                <Link
                  to="/properties"
                  className="w-full bg-primary text-white py-2 rounded-lg text-center hover:bg-red-600 transition"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
