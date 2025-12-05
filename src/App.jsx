
import { useState } from "react";
import Header from "./Components/Header";
import Banner from "./Components/Banner";
import Experts from "./Components/Experts";
import NewsLetter from "./Components/NewsLetter";
import Footer from "./Components/footer";


function App() {
 const [isMenuOpen, setisMenuOpen] = useState(false)

  return (
 
<>

<Header/>
<Banner/>
<Experts/>
<NewsLetter/>
<Footer/>
</>
      
    
  )
} 

export default App
