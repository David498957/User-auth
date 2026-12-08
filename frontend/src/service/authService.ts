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

export interface UserSummary {
  _id: string;
  username: string;
  email: string;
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

export const getAllUsers = async (): Promise<UserSummary[]> => {
  const res = await apiRequest.get<UserSummary[]>("/all-users");
  return res.data;
};

export const logoutService = async() => {
    
const res = await apiRequest.post("/logout")
return res.data
}