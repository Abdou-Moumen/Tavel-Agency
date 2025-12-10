
import { getToken } from "./apiAuth";

import api from "./axios-client.js";

export async function getUsers( page = 1) {


  
  const tokenValue =  getToken()



  const res = await api.get(`/admin/employees?page=${page}`,{
    headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${tokenValue}`,
  }},);

  // fetch won't throw error on 400 errors (e.g. when URL is wrong), so we need to do it manually. This will then go into the catch block, where the message is set
  //const data =  JSON.stringify(res.data);

  
  return res.data;
}


export async function createUser(newUser) {
    try {
      const tokenValue =  getToken()

      const res = await api.post('/admin/createEmployee',newUser,{
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenValue}`,
      }})

      return res.data
    } catch {
      throw Error('Failed creating your order');
    }
  }


export async function deleteUser(id) {
    try{
      const tokenValue =  getToken()
      const res = await api.delete(`/admin/deleteEmployee/${id}`,{
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenValue}`,
      }})

      return res.data
    }catch(error){
      console.log(error.message)
      throw Error('failed to delete user');
    }
  }

export async function EditUser(editUser){
  try{
    const tokenValue =  getToken()
    const res=await api.patch('/admin/EmployeesUpdate',editUser ,{
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenValue}`,
    }})
    return res.data
    }catch{
    throw Error('failed to delete user');
  }
}
