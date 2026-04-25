import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const categories = [
    "Vegetables & Fruits",
    "Bakery & Biscuits",
    "Cold Drinks & Juices",
    "Dry Fruits, Masala & Oil",   
  ];

  const usefulLinks = [
    "Support",
    "FAQ",  
    "About Us",
    "Privacy Policy",
  ];

  return (
    <footer className="bg-blue-50 border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16"> 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mb-10">
 
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Categories
            </h3>
            <ul className="space-y-2">
              {categories.map((category, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links Column */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Useful Links
            </h3>
            <ul className="space-y-2">
              {usefulLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address Column */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Address
            </h3>
            <p className="text-gray-600 text-sm">
              MY DAILY BILL ECOM <br />
              123 Market Street, <br />
              City Name, State, ZIP <br />
              Country
            </p>
          </div>

          {/* Social Media Column */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-tr from-pink-500 to-orange-400 rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white hover:bg-blue-800 transition-colors"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div> 
        
        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            2016–2025. All Rights Reserved.
          </p>
          <p className="text-sm text-gray-500">
            Designed and Developed by{" "}
            <span className="font-semibold">MY DAILY BILL ECOM</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}