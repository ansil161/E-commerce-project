import axios  from "axios"


const adminapi=axios.create({
    baseURL:'http://localhost:8000/admin/',
    withCredentials:true,

}
 
)


adminapi.interceptors.response.use(
    (response)=>response,
    async(error)=>{
        const originalRequest=error.config
        
        if(error.response?.status==401 && !originalRequest._retry){
            originalRequest._retry=true
            try{
                await axios.post('http://localhost:8000/api/refresh/',{},{withCredentials:true})
                return api(originalRequest)
            }catch(refreshError){
                if(localStorage.getItem('user')){
                    localStorage.removeItem('user')
                    window.location.href='/Login'
                }
                return Promise.reject(refreshError)
            }
        }
        return Promise.reject(error)
    }
)

export default adminapi