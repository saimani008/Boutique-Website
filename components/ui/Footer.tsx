export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="font-serif text-2xl mb-4">Boutique</h3>
          <p className="text-gray-500 text-sm max-w-sm">
            The art of timeless design. Elevate your wardrobe with our meticulously curated collections.
          </p>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-4 uppercase tracking-wider">Newsletter</h4>
          <p className="text-gray-500 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
          <form className="flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 bg-white border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:border-black transition-colors"
            />
            <button type="submit" className="bg-black text-white px-6 py-2 text-sm hover:bg-gray-800 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-20 mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
        <p>&copy; {new Date().getFullYear()} Boutique. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-gray-600">Privacy Policy</a>
          <a href="#" className="hover:text-gray-600">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
