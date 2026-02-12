import axios from "axios";

const API_URL="http://localhost:8086/api/products";

const getAuthHeader=()=>{
 const token=localStorage.getItem("token");
 return {
   headers:{
     Authorization:`Bearer ${token}`
   }
 };
};

export const getProducts=()=>{
 return axios.get(API_URL,getAuthHeader());
};

export const getProductById=(id)=>{
 return axios.get(`${API_URL}/${id}`,getAuthHeader());
};

export const addProduct=(product)=>{
 return axios.post(API_URL,product,getAuthHeader());
};

export const deleteProduct=(id)=>{
 return axios.delete(`${API_URL}/${id}`,getAuthHeader());
};

export const updateProduct=(id,product)=>{
 return axios.put(`${API_URL}/${id}`,product,getAuthHeader());
};

