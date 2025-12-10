import Home from "../ui/Home"
import About from "../ui/About"
import Contact from "../ui/Contact"
import Footer from "../ui/Footer"
import styles from '../styles/HomePage.module.css'

const HomePage = () => {
  return (
    <div className={styles.App}>
                <Home />
                <About />
                <Contact />
                <Footer />
    </div>
  )
}

export default HomePage
