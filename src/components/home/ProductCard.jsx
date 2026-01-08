import Tilt from "react-parallax-tilt"

function ProductCard({ product }) {
  return (
    <Tilt
      tiltMaxAngleX={10}
      tiltMaxAngleY={10}
      scale={1.05}
      transitionSpeed={1000}
      glareEnable={true}
      glareMaxOpacity={0.15}
      glareColor="#ffffff"
      glarePosition="all"
      className="h-full"
    >
      <div
        className="
          group
          h-full
          bg-gray-50
          rounded-2xl
          p-6
          transition-all duration-300
          hover:shadow-2xl
          flex flex-col
        "
      >
        {/* IMAGE WRAPPER */}
        <div className="relative flex items-center justify-center h-52">
          
          {/* BADGE */}
          <span className="absolute top-4 left-4 text-xs font-semibold bg-black text-white px-3 py-1 rounded-full z-10">
            NEW
          </span>

          {/* HOVER GLOW */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 rounded-2xl" />

          <img
            src={product.image}
            alt={product.name}
            className="
              relative
              w-56
              object-contain
              transition-transform duration-500
              group-hover:rotate-[-8deg]
              group-hover:scale-110
            "
          />
        </div>

        {/* PRODUCT INFO */}
        <div className="mt-6 text-center flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold">
              {product.name}
            </h3>

            <p className="text-gray-500 mt-1">
              {product.price}
            </p>
          </div>

          <button
            className="
              mt-4
              px-6 py-2
              text-sm font-semibold
              border border-black
              transition-all duration-300
              hover:bg-black hover:text-white
              active:scale-95
            "
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Tilt>
  )
}

export default ProductCard
