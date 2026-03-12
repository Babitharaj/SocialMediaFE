import axiosConfig from "./AxiosConfig"
import { BaseURL } from "./BaseUrl"

export const addPostData=async(reqBody)=>{
return await axiosConfig("post",`${BaseURL}/addPost`,reqBody)
}

export const getPosts=async()=>{
return await axiosConfig("get",`${BaseURL}/getPostData`,"")
}

export const editPost=async(id,reqBody)=>{
return await axiosConfig("put",`${BaseURL}/${id}/updatePostData`,reqBody)
}

export const deletePost=async(id)=>{
return await axiosConfig("delete",`${BaseURL}/${id}/deletePostData`,{})
}