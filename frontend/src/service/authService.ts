import apiRequest from "../utils/apiRequest";

interface RegisterPayload {
username:string;
email:string;
password:string
}

interface LoginPayload {

email:string;
password:string
}

// register service
export const register = async(payload:RegisterPayload) => {
const res = await apiRequest.post("/register",payload)
return res.data
}

// Login service
export const login = async(payload:LoginPayload) => {
    
const res = await apiRequest.post("/login",payload)
return res.data
}