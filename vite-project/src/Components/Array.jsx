import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

const Array = () =>{
    const { searchTerm: paramTerm } = useParams();
    const navigate = useNavigate();
    const [array] = useState(["Kinyarwanda","Biology","Set"]);
    const [searchTerm, setSearchTerm] = useState(paramTerm || "");
    const [filteredArray, setFilteredArray] = useState([]);
    
    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    }

    useEffect(() => {
        const filtered = array.filter(item => item.toLowerCase().includes(searchTerm.toLowerCase()));
        setFilteredArray(filtered);
        navigate(searchTerm ? `/array/${encodeURIComponent(searchTerm)}` : '/array');
    }, [searchTerm, array, navigate])

    useEffect(() => {
        document.title = `Item Searched: ${searchTerm}`;
    },[searchTerm])

return(
    <>
    <div className="containing">
        <input type="search" name="array" value={searchTerm} onChange={handleSearch} />
        <button type="submit" onClick={() => handleSearch({target: {value: searchTerm}})}>Search</button>
        {
            filteredArray.map((p, index) => {
                return <p key={index}>{p}</p>
                }
            )
        }
    </div>
    </>
)
}
export default Array