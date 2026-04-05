import { useQuery } from "@tanstack/react-query"
import { apiDatadetails } from "../Api/Api"
import { useParams } from "react-router-dom"

export const FetchDetails = () => {

    const { id } = useParams();

    const { data, isLoading, isError } = useQuery({
        queryKey: ['post',id],
        queryFn: () => apiDatadetails(id),
    })
    console.log(data)

    return (
        <>
          <ul>
            <li>
                {data?.id}
            </li>
            <li>
                {data?.title}
            </li>
            <li>
                {data?.body}
            </li>
          </ul>

        </>
    )
}