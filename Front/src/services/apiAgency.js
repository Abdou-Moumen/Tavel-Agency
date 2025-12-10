
import {getToken} from "./apiAuth.js";
import api from "./axios-client.js";



// todo i get in return the name of the agency and it id 
// export async function getAllAgenciesName(){
//     try{

//         const tokenValue =  getToken()

        

//         const res = await api.get('/admin/agencies',{
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${tokenValue}`,
//         }},);

//         return res.data

//       }catch{
//         throw Error("cant load all the agencies name somthing is wrong")
//     }
     
// }


export async function getAllAgenciesName(searchQuery = "", page = 1) {
  try {
    const tokenValue = getToken();
    const url = searchQuery
      ? `/admin/agencies?query=${searchQuery}&page=${page}`
      : `/admin/agencies?page=${page}`;

    const res = await api.get(url, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenValue}`,
      },
    });

    return res.data;
  } catch {
    throw Error("Can't load all the agencies' names. Something is wrong.");
  }
}







export async function getAllEmails(agencyId){
    try{
        const tokenValue =  getToken()
        let url = '/admin/AllEmailAndPassword';

        if (agencyId !== undefined) {
            url = `/admin/agency/${agencyId}`;
        }

        const res = await api.get(url,{
            headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${tokenValue}`,
        }});

        console.log("i am from the function that is getting Emails" , res.data)

        return res.data

    }catch{
        throw Error("cant load all the Emails somthing is wrong")
    }
}





export async function CreateEmail(newEmail){

    try {
      const tokenValue =  getToken()

      const res = await api.post('/admin/CreateEmailAndPassword',newEmail,{
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenValue}`,
      }})

      return res.data
    } catch {
      throw Error('Failed creating your Email');
    }



}

export async function deleteEmail(id) {
    try {
        const tokenValue = getToken()
        const res = await api.delete(`/admin/DeleteEmailAndPassword/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${tokenValue}`,
            }
        })

        return res.data
    } catch (error) {
        console.log(error.message)
        throw Error('failed to delete Email');
    }
}


export async function EditEmail(editEmail){
  try{
    const tokenValue =  getToken()
    const res=await api.patch('/admin/UpdateEmailAndPassword',editEmail ,{
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenValue}`,
    }})
    return res.data
    }catch{
    throw Error('failed to delete user');
  }
}


export async function ValidateEmail(id) {
  try {
        const data = {id: id}
      const tokenValue = getToken()
      const res = await api.post(`/admin/validateEmailAndPassword/${id}`,data, {
          headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${tokenValue}`,
          }
      })

      return res.data
  } catch (error) {
      console.log(error.message)
      throw Error('failed to Validate Email');
  }
}
export async function PayEmail(id) {
  try {
        const data = {id: id}
      const tokenValue = getToken()
      const res = await api.post(`/admin/validPayment/${id}`,data, {
          headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${tokenValue}`,
          }
      })

      return res.data
  } catch (error) {
      console.log(error.message)
      throw Error('failed to Validate Email');
  }
}