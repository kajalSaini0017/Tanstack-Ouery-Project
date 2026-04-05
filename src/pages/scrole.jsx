import { useInfiniteQuery } from "@tanstack/react-query"
import { fetchUsers } from "../Api/Api"
import { useEffect } from "react";
import {useInView} from 'react-intersection-observer'

export function FetchInifinity() {

       const { data, hasNextPage, fetchNextPage,isFetchingNextPage,status } = useInfiniteQuery({
              queryKey: ["users"],
              queryFn: fetchUsers,
              getNextPageParam: (lastPage, allPages) => {
                    
                     return lastPage.length === 10 ? allPages.length * 10 : undefined
              }

       })
       const {ref,inView} =useInView({
              threshold:1
       })
       useEffect(()=>{
              if(inView && hasNextPage){
                     fetchNextPage()
              }
       },[hasNextPage,fetchNextPage,inView])

       // const handleScroll = () => {
       //        const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5;
       //        if (bottom && hasNextPage) {
       //               fetchNextPage();
       //        }
       // }

       // useEffect(() => {
       //        window.addEventListener("scroll", handleScroll)
       //        return ()=> window.removeEventListener("scroll", handleScroll)
       // }, [hasNextPage])

        if(status==="loading") return <div>Loading</div>
        if(status==="error") return <div>Error fatching data</div>
       return (
              <>
                     <h1>Infinite Scroll with React Query</h1>
                     {/* {data?.pages?.map((page,index)=>(
              <ul key={index} style={{display:"flex", flexDirection:"column"}}>
                     {page.map((user)=>(
                            <li key={user.id}
                            style={{padding:"10px",border:"1px solid #ccc"}}>
                                   <p>{user.login}</p>
                                   <img src={user.avatar_url} alt={user.login} width={50} height={50}
                                   />
                            </li>
                     ))}
              </ul>
          ))} */}
                     <div>
                            <ul className="section-accordion">
                                   {data?.pages?.map((page, pageIndex) => (
                                          page.map((curElem) => (
                                                 <li key={curElem.id} className="box">
                                                        <p>{curElem.title}</p>
                                                        <p>{curElem.body}</p>
                                                 </li>
                                          ))
                                   ))}
                            </ul>
                       <div ref={ref}>{isFetchingNextPage? "Loading more..." : hasNextPage ? "Scroll Down to load more" : "No mor users"}</div>  
                     </div>
              </>
       )
}