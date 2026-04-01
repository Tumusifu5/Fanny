import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import About from "./Components/About"
import Home from "./Components/Home"
import Header from "./Components/Header"
import Array from "./Components/Array"
export default function App(){
    
    const NotFound = () => {
        return <h1 style={{textAlign:'center'}}>404- Page Not Found!</h1>
    }
    return(
<>
<Router>
    <Header />
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/array/:searchTerm?" element={<Array/>}/>
        <Route path="*" element={<NotFound/>}/>
    </Routes>
</Router>
</>
    )
}