
//import {API_URL} from './apiUsers'
import api from './axios-client.js';

export async function Login({ email, password }) {
  try {
    const data = { email, password };
    console.log(JSON.stringify(data));
    const response = await api.post('/admin/login', data, {
      headers: {
          'Content-Type': 'application/json',
      },
  });


  console.log(response)
  


    
    //localStorage.setItem('accessToken', response.data.token);
    

    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 1); // Cookie expires in 1 day
    const cookieValue = `accessToken=${response.data.token}; expires=${expirationDate.toUTCString()}; path=/; SameSite=Strict; Secure`;
    document.cookie = cookieValue;

    
  } catch (error) {
    throw new Error(`Login failed: ${error.message}`);
  }
}

export async function getUser() {
  try {
    // Retrieve the access token from the HttpOnly cookie
    // const cookies = document.cookie.split('; ');
    // const accessTokenCookie = cookies.find(cookie => cookie.startsWith('accessToken='));

    // // if (!accessTokenCookie) {
    // //   throw new Error('Access token not found');
    // // }

    // const tokenValue = accessTokenCookie.split('=')[1];
    // console.log(tokenValue);

    const tokenValue =  getToken()

    //Construct the GET request with authorization header
    const response = await api.get(`/admin/user`, {
      
      headers: {
        'Authorization': `Bearer ${tokenValue}`, // Use Bearer token scheme
      },
    });


    
    // const data =  JSON.stringify(response.data);

    


    // console.log('this is me the respance object ' + response)
    // console.log('this is me the response object ', JSON.stringify(response.data));

    
    
    
    return response.data;
    
  }catch (error) {
    throw Error(error.message); // Re-throw the error for handling in the calling code
  }
}



 
 export async function UpdateAccount({firstname,lastname}){

  try{
    //if he want to update the first and last name 

    // const cookies = document.cookie.split('; ');
    // const accessTokenCookie = cookies.find(cookie => cookie.startsWith('accessToken='));

    // // if (!accessTokenCookie) {
    // //   throw new Error('Access token not found');
    // // }

    // const tokenValue = accessTokenCookie.split('=')[1];
    // console.log(tokenValue);

    const tokenValue =  getToken()



    
        // const data = {first_name,last_name}
        console.log('the first name and last name that will be sent to the backend ' , firstname , lastname)
        const user =await getUser()

        console.log('user befor any modification' , user)

        const data = {...user,first_name:firstname,last_name:lastname}

        console.log('user after modification' , data)

        

        

    
        const res= await api.patch('/admin/UpdateProfile',data,{
        
        
        headers:{
          
          'Authorization': `Bearer ${tokenValue}`,
  
        }
  
       
      })
    
    // else{
    //    res = await api.post(`${API_URL}/UpdateProfile`,{password},{
        
        
    //     headers:{
    //       'Authorization': `Bearer ${tokenValue}`,
  
    //     }
  
       
    //   })
    // }
    
    // if(!res.ok) throw Error('somthing wrong with the update of user info')

    return res
  }catch(error){
    throw Error('get the error in update account ' + error)
  }
 }


 export async function UpdatePassword({new_password}){
  try{
    

    const tokenValue =  getToken()


    const data = {new_password:new_password}

    

    

    const res = await api.patch('/admin/UpdateProfilePassword',data,{
        
        
        headers:{
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenValue}`,

        }
      })

    return res

  }catch(error){
    throw Error('get the error in update password ' + error)
  }
  }




 // this is used to retrieve the token from the secure cookie

 export function getToken(){
  const cookies = document.cookie.split('; ');
    const accessTokenCookie = cookies.find(cookie => cookie.startsWith('accessToken='));

    // if (!accessTokenCookie) {
    //   throw new Error('Access token not found');
    // }

    const tokenValue = accessTokenCookie.split('=')[1];
    console.log(tokenValue);
    return tokenValue
 }









  
  
  





