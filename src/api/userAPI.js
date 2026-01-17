
















// import axiosInstance from "./axiosInstance";

// // 🔹 Register User
// export const registerUser = (data) => {
//   return axiosInstance.post("/user/register", data);
// };

// // Login user 
// export const loginUser = (data) =>{
//     return axiosInstance.post("/user/login",data)
// }


// export const getLoggedUser = () => {
//   return axiosInstance.get("/user/getUserInfo")
// }


// export const getDoctorList = () =>{
//     return axiosInstance.get("/user/doctorList")
// }

// export const getAllUsers = () => {
//   return axiosInstance.get("/user/users");
// };

import axiosInstance from "./axiosInstance";
import axios from "axios";

// 🔹 Register User
export const registerUser = (data) => {
  return axiosInstance.post("/user/register", data);
};

// Login user 
export const loginUser = (data) =>{
    return axiosInstance.post("/user/login", data)
}


export const getLoggedUser = () => {
  return axiosInstance.get("/user/getUserInfo")
}


export const getDoctorList = () =>{
    return axiosInstance.get("/user/doctorList")
}

export const getAllUsers = () =>{
return axiosInstance.get("/user/users");
}

export const appliedDoctorList=()=>{
  return axiosInstance.get("/doc/docApplyList")
}



// upload profile photo
export const updateProfilePhoto = (formData) => {
  return axiosInstance.put("/user/photo", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};




  