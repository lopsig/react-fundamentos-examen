import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { JugadorList } from "./components/JugadorList"
import { Navbar } from "./components/Navbar"



function App() {


  return (
    <>
      <Navbar/>
      <Header />
      <div className="main-content">
        <JugadorList/>
      </div>
      <Footer/>
    </>
  )
}

export default App
