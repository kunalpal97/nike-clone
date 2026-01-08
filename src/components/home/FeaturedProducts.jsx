

import ProductCard from "./ProductCard.jsx"

import shoe1 from "../../assets/images/shoe1.png"
import shoe2 from "../../assets/images/shoe2.png"
import shoe3 from "../../assets/images/shoe3.png"
import shoe4 from "../../assets/images/shoe4.png"
import shoe5 from "../../assets/images/shoe5.png"
import shoe6 from "../../assets/images/shoe6.png"

const products = [
  {
    id: 1,
    name: "Nike Air Max",
    price: "₹12,999",
    image: shoe1,
  },
  {
    id: 2,
    name: "Nike Zoom Fly",
    price: "₹10,499",
    image: shoe2,
  },
  {
    id: 3,
    name: "Nike Revolution",
    price: "₹7,999",
    image: shoe3,
  },
  {
    id: 4,
    name: "Nike Jordan",
    price: "₹8,999",
    image: shoe4,
  },
  {
    id: 5,
    name: "Air Jordan 1 Mid",
    price: "₹7,995",
    image: shoe5,
  },
  {
    id: 6,
    name: "Air Jordan 1 Low",
    price: "₹8,295",
    image: shoe6,
  },
]

function FeaturedProducts() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Featured Products
          </h2>
          <p className="text-gray-500 mt-3">
            Check out our latest and trending shoes
          </p>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default FeaturedProducts
