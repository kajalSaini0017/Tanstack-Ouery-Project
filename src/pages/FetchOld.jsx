import { useEffect,useState } from "react";
import { apiData } from "../Api/Api";

export const FetchOld = () => {
    const [post, setPost] = useState([]);
    const [isLoading,setLoading]=useState(true);
    const [isError,setError]=useState(false)

    const getData =async ()=>{
       try{
           const res= await apiData();
           res.status === 200 ? setPost(res.data) : [];
           setLoading(false)
       }
       catch(error){
           setError(true);
           setLoading(false)
       }
    }
    useEffect(() => {
           getData()
    }, [])

    if(isError) return <p>Something went wrong!</p>
    if(isLoading) return <p>Loading...</p>

    return (
        <div>
            <ul className="section-accordion">
                {post.map((curElem)=>{
                    return (
                        <li key={curElem.id} className="box">
                            <p>{curElem.title}</p>
                            <p>{curElem.body}</p>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}