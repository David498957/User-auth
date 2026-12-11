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

 export interface EditPayload {

email:string;
username:string
}

export interface UserSummary {
  _id: string;
  username: string;
  email: string;
}

export interface UserDetails {
  id: string;
  username: string;
  email: string;
}

export interface UserDetailsResponse {
  message: string;
  user: UserDetails;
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

export const getUserDetailsService = async(userId: string): Promise<UserDetailsResponse> => {
  const res = await apiRequest.get<UserDetailsResponse>(`/user-details/${userId}`);
  return res.data;
};

export const editUserService = async(userId: string, userData: EditPayload) => {
  const res = await apiRequest.put(`/edit/${userId}`, userData);
  return res.data;
};
export const deleteUserService = async(userId: string) => {
  const res = await apiRequest.delete(`/delete/${userId}`);
  return res.data;
};