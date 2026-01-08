import men from "../../assets/images/men_nike.png"
import women from "../../assets/images/women.png"
import kids from "../../assets/images/kids_nike.png"
import running from "../../assets/images/men_running.png"

const categories = [
  { id: 1, title: "Men", image: men },
  { id: 2, title: "Women", image: women },
  { id: 3, title: "Kids", image: kids },
  { id: 4, title: "Running", image: running },
]

function Categories() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Shop by Category
          </h2>
          <p className="text-gray-400 mt-3">
            Find the perfect style for every move
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="
                group
                relative
                h-80
                rounded-2xl
                overflow-hidden
                cursor-pointer
              "
            >
              {/* IMAGE */}
              <img
                src={cat.image}
                alt={cat.title}
                className="
                  w-full h-full object-cover
                  transition-transform duration-500
                  group-hover:scale-110
                "
              />

              {/* DARK OVERLAY */}
              <div
                className="
                  absolute inset-0
                  bg-black/40
                  transition-opacity duration-300
                  group-hover:bg-black/60
                "
              />

              {/* TEXT */}
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl font-bold tracking-wide">
                  {cat.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Categories


