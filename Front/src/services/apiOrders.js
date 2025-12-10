

//import {API_URL} from './apiUsers'
import { getToken } from './apiAuth'
import api from "./axios-client.js";


// export async function getAllOrders(){
//   try{
//     const tokenValue =  getToken()
//     const res = await axios.get('/admin/clientAndorders',{
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${tokenValue}`,
//     }})

//     return res.data
//   }catch{
//     throw Error('somthing is wrong with the get all Orders')
//   }
  

// }


// export async function getAllOrders(searchQuery = "" , page) {
//   try {
//     const tokenValue = getToken();
//     const url = searchQuery
//       ? `/admin/clientAndorders?query=${searchQuery}`
//       : "/admin/clientAndorders";

//     const res = await axios.get(url, {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${tokenValue}`,
//       },
//     });

//     return res.data;
//   } catch (error) {
//     throw new Error("Can't load all the orders. Something is wrong.");
//   }
// }

// page_size = 10
export async function getAllOrders(searchQuery = "", page = 1) {
  try {
    const tokenValue = getToken();
    const url = searchQuery
      ? `/admin/clientAndorders?query=${searchQuery}&page=${page}`
      : `/admin/clientAndorders?page=${page}`;

    const res = await api.get(url, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenValue}`,
      },
    });

    return res.data;
  } catch (error) {
    throw new Error("Can't load all the orders. Something is wrong.");
  }
}

export async function getConformedOrders ( page = 1){
  try{
    const tokenValue =  getToken()
    const res = await api.get(`/admin/ConfirmedclientAndorders?page=${page}`,{
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenValue}`,
    }})

    return res.data

  }catch{

    throw Error('somthing is wrong with the get conformed orders')

  }
}




//TODO abdou will do it 
export async function getOrder(id){
  try{
    const tokenValue =  getToken()
    const res = await api.get(`/admin/ClientsAndOrdersAndPayments/${id}`,{
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenValue}`,
    }})
    return res.data
  }
  catch{
    throw Error('somthing is wrong with the get order by id')
  }
}


export async function payOrder(Checkin){
  try{
    const tokenValue =  getToken()
    const res = await api.patch('/admin/handle',Checkin,{
      headers: {
        'Content-Type': 'application/json ',
        'Authorization': `Bearer ${tokenValue}`,
    }})
    return res.data

}
  catch{
    throw Error('somthing is wrong with the pay order')
  }
}

// add new order
export async function addOrder(newOrder) {
  try {
    const tokenValue = getToken();
    console.log('newOrder************************************//////*/*/*', newOrder);
    const res = await api.post('/admin/PleaseCreateOrder', newOrder, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${tokenValue}`,
      },
    });
    return res.data;
  } catch (error) {
    throw Error('failed to create new order');
  }
}


export async function GetAllOrderFullInfo(EditOrderId){
  try{
    
    const tokenValue =  getToken()
    const res = await api.get(`/admin/AllClientInformation/${EditOrderId}`,{
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenValue}`,
    }})
    return res.data
  }
  catch{
    throw Error('somthing is wrong with the get order by id')
  }
}



export async function getOrderImages(orderId) {
  try {
    const tokenValue = getToken();
    const res = await api.get(`/admin/PassportImages/${orderId}`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenValue}`,
    }})

    return res.data;

  } catch (error) {

    throw Error('failed to get order images');
  }

}

export async function EditOrderInfo(orderInfo) {
  try {
    const tokenValue = getToken();
    const res = await api.post('/admin/OrdersUpdate', orderInfo, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenValue}`,
    }})

    return res.data;

  } catch (error) {

    throw Error('failed to edit order info');
  }

}
export async function EditOrderImages(orderImages) {
  try {
    const tokenValue = getToken();
    const res = await api.post('/admin/updateImage', orderImages, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${tokenValue}`,
    }})

    return res.data;

  } catch (error) {

    throw Error('failed to edit order info');
  }

}



  
  


  




