
//import { API_URL } from "./apiUsers";
import { getToken } from "./apiAuth";
import api from "./axios-client.js";



// export async function getAllClient(){
    

//     try{

//         const tokenValue =  getToken()



//         const res = await axios.get('/admin/Clients',{
//             headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${tokenValue}`,
//         }},);

//         console.log("i am from the function that is getting Clients" , res.data)

//         return res.data

//     }catch{
//         throw Error("cant load all the client somthing is wrong")
//     }




// }


export async function getAllClient(searchQuery = "" , page = 1) {
  try {
      const tokenValue = getToken();
      const url = searchQuery ? `/admin/Clients?query=${searchQuery}&page=${page}` : `/admin/Clients?page=${page}`;

      const res = await api.get(url, {
          headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${tokenValue}`,
          },
      });

      return res.data;
  } catch (error) {
      throw new Error("Can't load all the clients. Something is wrong.");
  }
}


export async function deleteClient(id) {
    try{
      const tokenValue =  getToken()
      const res = await api.delete(`/admin/deleteClient/${id}`,{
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

export async function EditClient(editUser){
  try{
    const tokenValue =  getToken()
    const res=await api.patch('/admin/ClientesUpdate',editUser ,{
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenValue}`,
    }})
    return res.data
    }catch{
    throw Error('failed to delete user');
  }
}
