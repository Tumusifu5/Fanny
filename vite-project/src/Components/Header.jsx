import { Link } from "react-router-dom"
import './Css.css'
const Header = () => {

return(
    <>
    <div className="container">
        <div className="links-btn">
<Link to={'/'} className="link-btn" style={{color:'#ffff',textDecoration:'none'}}>Home</Link>
        <Link to={'/about'} className="link-btn" style={{color:'#ffff',textDecoration:'none'}}>About</Link>
        </div>
        
    </div>
    </>
)
}
export default Header