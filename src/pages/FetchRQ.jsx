import { NavLink } from "react-router-dom";
import { apiData, deletePost, updatePost } from "../Api/Api";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

export const FetchRQ = () => {

    const [pageNumber, setPageNumber] = useState(0)
    const getData = async (page) => {
        try {
            const res = await apiData(page);
            return res.status === 200 ? res.data : [];
        }
        catch (error) {
            throw new Error(error.message);

        }
    }
    // useEffect(() => {
    //        getData()
    // }, [])
    const { data, isPending, isError, error } = useQuery({
        queryKey: ['posts', pageNumber],
        queryFn: () => getData(pageNumber),
        placeholderData: keepPreviousData,

        //staleTime:10000,
        // refetchInterval: 1000,
        // refetchIntervalInBackground: true
    })
    const apidelete = async (id) => {
        const res = await deletePost(id);
        return res;

    }
    const queryclient = useQueryClient();

    const deletemutate = useMutation({
        mutationFn: (id) => apidelete(id),
        onSuccess: (data, id) =>
            queryclient.setQueryData(['posts', pageNumber], (curElem) => {
                return curElem?.filter((item) => item.id !== id)
            })
    })
    const updatemutate = useMutation({
        mutationFn: (id) => updatePost(id),
        onSuccess: (apidata, postid) => {
            queryclient.setQueryData(['posts',pageNumber],(curElem)=>{
                return curElem?.map((item)=>
                   item.id === postid ? { ...item, title: apidata.data.title } : item
                )
            })
             
        }
    })


    if (isError) return <p>Error : {error.message || "Something went wrong"}</p>
    if (isPending) return <p>Loading...</p>


    return (
        <div>
            <ul className="section-accordion">
                {data?.map((curElem) => {
                    const { id, title, body } = curElem;
                    return (
                        <li key={id} className="box">
                            <NavLink to={`/rq/${id}`}>
                                <p>{id}</p>
                                <p>{title}</p>
                                <p>{body}</p>
                            </NavLink>
                            <button onClick={() => deletemutate.mutate(id)}>Delete</button>
                            <button onClick={() => updatemutate.mutate(id)}>Update</button>

                        </li>
                    )
                })}
            </ul>
            <div className="pagebtn">
                <button disabled={pageNumber === 0 ? true : false} onClick={() => setPageNumber((prev) => prev - 3)}>Prev</button>
                <h3>{(pageNumber / 3) + 1}</h3>
                <button disabled={data?.length <= 1 ? true : false} onClick={() => setPageNumber((prev) => prev + 3)}>Next</button>
            </div>
        </div>
    )
}