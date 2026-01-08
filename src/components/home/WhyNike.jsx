import { ShieldCheck, Zap, Truck, RefreshCcw } from "lucide-react"

const features = [
  {
    id: 1,
    title: "Premium Quality",
    desc: "Crafted with top-grade materials for unmatched comfort and durability.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    title: "Innovative Design",
    desc: "Built using cutting-edge technology to enhance performance.",
    icon: Zap,
  },
  {
    id: 3,
    title: "Fast Delivery",
    desc: "Quick and reliable shipping, straight to your doorstep.",
    icon: Truck,
  },
  {
    id: 4,
    title: "Easy Returns",
    desc: "Hassle-free returns within 7 days for a worry-free experience.",
    icon: RefreshCcw,
  },
]

function WhyNike() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Why Choose Nike
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Built for athletes, designed for everyday comfort and performance.
          </p>
        </div>

        {/* FEATURES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.id}
                className="
                  group
                  bg-white/5
                  border border-white/10
                  rounded-2xl
                  p-8
                  text-center
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:bg-white/10
                "
              >
                {/* ICON */}
                <div
                  className="
                    w-14 h-14 mx-auto
                    flex items-center justify-center
                    rounded-full
                    bg-white text-black
                    transition-all duration-300
                    group-hover:scale-110
                  "
                >
                  <Icon size={26} />
                </div>

                {/* TEXT */}
                <h3 className="mt-6 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default WhyNike
