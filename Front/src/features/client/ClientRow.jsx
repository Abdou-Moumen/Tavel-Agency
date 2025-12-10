import styled from "styled-components";
import { format } from "date-fns";

import Table from "../../ui/Table";
import Row from "../../ui/Row";
import { useState } from "react";
import { HiPencil, HiTrash } from "react-icons/hi2";
import EditClientForm from "./EditClientForm";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteClient } from "../../services/apiClient";
import toast from "react-hot-toast";





const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;



function ClientRow({
  client
}) {

  
  const [showEditForm,setShowEditForm]=useState(false)

  const {
    id,
    first_name,
    last_name,
    email,
    gender,
    phone_1,
    phone_2,
    birthDate,
  
 
 
  
} = client

const queryClient = useQueryClient()

const {isLoading:isDeleting, mutate} = useMutation(
  {
    mutationFn:deleteClient,
    onSuccess:()=>{
        toast.success("user successfully deleted")

        queryClient.invalidateQueries({
          queryKey:['GetAllClients'],
        })
    },
    onError:(err)=>{
      toast.error(err.message)
    }
  }
)



 

  return (
    <>
    <Table.Row>
    
      <Stacked>
        <span>{first_name}</span>
        <span>{last_name}</span>
      </Stacked>

      <Stacked>
        {email}
      </Stacked>

      <Stacked>
      {format(new Date(birthDate), "MMM dd yyyy")} 
      </Stacked>

      <Stacked>
        {gender}
      </Stacked>

      <Stacked>
        <span>{phone_1}</span>
        <span>{phone_2}</span>
      </Stacked>
      <Row spacebtw='no' type='horizontal'>

      <button onClick={()=>setShowEditForm((showEditForm)=>!showEditForm)} ><HiPencil/></button>
      <button onClick={()=>mutate(id)} disabled={isDeleting}><HiTrash/></button>
      
      </Row>



      

      
    </Table.Row>
      {showEditForm && <EditClientForm ClientObject={client} onCloseEdit={()=>setShowEditForm((showEditForm)=>!showEditForm)} />}
      </>
  );
}

export default ClientRow;
