import axios from 'axios'
const api = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com'
})
export const apiData = (page) => {
    return api.get(`/posts?_start=${page}&_limit=3`)
}
export const apiDatadetails = async (id) => {
    try {
        const res = await api.get(`/posts/${id}`)
        return res.status === 200 ? res.data : [];

    } catch (error) {
        console.log(error)
    }
}
export const deletePost = (id) => {
    return api.delete(`/posts/${id}`)
}
export const updatePost = (id) => {
    return api.patch(`/posts/${id} `, { title: "I have updated" })
}

// Infinity Scrolling

export const fetchUsers = async ({ pageParam = 0 }) =>{
 try {
          const res = await api.get(`/posts?_start=${pageParam}&_limit=10`);
          return res.data;
    }catch(error){
        console.log(error)
    }
      
   
}
   
