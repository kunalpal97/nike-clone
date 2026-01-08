import shoe from "../../assets/images/shoe4.png"

function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-black via-[#0b0b0b] to-black text-white overflow-hidden">
      
      {/* BIG BACKGROUND TEXT */}
      <h1 className="
        absolute top-32 left-1/2 -translate-x-1/2
        text-[18vw] font-extrabold
        text-white/5 tracking-tight select-none
        pointer-events-none
      ">
        NIKE
      </h1>

      <div className="relative max-w-7xl mx-auto px-6 pt-40 pb-24 grid grid-cols-1 md:grid-cols-2 items-center gap-20">

        {/* LEFT CONTENT */}
        <div className="space-y-8 z-10">
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.05] tracking-tight">
            JUST DO <br />
            <span className="text-white/80">IT.</span>
          </h2>

          <p className="max-w-md text-gray-300 leading-relaxed">
            Built for speed, crafted for comfort.  
            Explore the latest Nike collection made to move.
          </p>

          {/* BUTTON */}
          <button
            className="
              group relative overflow-hidden
              px-10 py-4
              font-semibold
              text-black
              bg-white
              transition-all duration-300
              active:scale-95
            "
          >
            {/* SLIDE EFFECT */}
            <span
              className="
                absolute inset-0
                bg-gradient-to-r from-black to-gray-900
                translate-y-full
                group-hover:translate-y-0
                transition-transform duration-300
              "
            />
            <span className="relative z-10 group-hover:text-white transition-colors">
              Shop Now
            </span>
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center z-10">
          
          {/* GLOW */}
          <div className="
            absolute w-[420px] h-[420px]
            bg-gradient-to-tr from-white/20 via-white/10 to-transparent
            rounded-full blur-3xl
          " />

          {/* SHOE */}
          <img
            src={shoe}
            alt="Nike Shoe"
            className="
              relative w-[320px] sm:w-[380px] md:w-[480px]
              rotate-[-12deg]
              transition-all duration-700 ease-out
              hover:rotate-[-8deg] hover:-translate-y-3
            "
          />
        </div>

      </div>
    </section>
  )
}

export default Hero
