import { Link } from 'react-router-dom';
import { Share2 } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">FindMyStay</h3>
            <p className="text-gray-400">
              Find your perfect stay anywhere in the world.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/properties" className="hover:text-white">
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/bookings" className="hover:text-white">
                  My Bookings
                </Link>
              </li>
            </ul>
          </div>

          {/* For Hosts */}
          <div>
            <h4 className="text-lg font-semibold mb-4">For Hosts</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/host/dashboard" className="hover:text-white">
                  Host Dashboard
                </Link>
              </li>
              <li>
                <Link to="/host/dashboard" className="hover:text-white">
                  Manage Properties
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} FindMyStay. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white">
                <Share2 size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Share2 size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Share2 size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Share2 size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
