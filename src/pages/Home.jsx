import Navbar from '../components/common/Navbar.jsx'
import Hero from '../components/home/Hero.jsx'
import FeaturedProducts from '../components/home/FeaturedProducts.jsx'
import Categories from '../components/home/Categories.jsx'
import WhyNike from '../components/home/WhyNike.jsx'
import Footer from '../components/common/Footer.jsx'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <Categories />
      <WhyNike />
      <Footer />
    </>
  )
}

export default Home
