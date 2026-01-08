import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

function Footer() {
  return (
    <footer className="bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">

          {/* BRAND */}
          <div>
            <h3 className="text-xl font-bold tracking-wide">NIKE</h3>
            <p className="text-gray-400 mt-4 text-sm leading-relaxed">
              Bringing inspiration and innovation to every athlete in the world.
              If you have a body, you are an athlete.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-white transition cursor-pointer">About Nike</li>
              <li className="hover:text-white transition cursor-pointer">Careers</li>
              <li className="hover:text-white transition cursor-pointer">News</li>
              <li className="hover:text-white transition cursor-pointer">Investors</li>
            </ul>
          </div>

          {/* HELP */}
          <div>
            <h4 className="font-semibold mb-4">Help</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-white transition cursor-pointer">Order Status</li>
              <li className="hover:text-white transition cursor-pointer">Delivery</li>
              <li className="hover:text-white transition cursor-pointer">Returns</li>
              <li className="hover:text-white transition cursor-pointer">Contact Us</li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex items-center gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, idx) => (
                <div
                  key={idx}
                  className="
                    w-10 h-10
                    flex items-center justify-center
                    rounded-full
                    border border-white/20
                    text-gray-300
                    transition-all duration-300
                    hover:bg-white hover:text-black
                    cursor-pointer
                  "
                >
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Nike, Inc. All Rights Reserved.</p>

          <div className="flex gap-6 mt-4 sm:mt-0">
            <span className="hover:text-white transition cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition cursor-pointer">Terms of Use</span>
            <span className="hover:text-white transition cursor-pointer">Cookies</span>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
