import  { useState } from "react";
import Table from "../../ui/Table.jsx";
import { HiPencil, HiTrash } from "react-icons/hi2";


import Row from "../../ui/Row.jsx";
import {useMutation, useQueryClient} from "@tanstack/react-query";

import toast from "react-hot-toast";
import {PayEmail, ValidateEmail, deleteEmail} from "../../services/apiAgency.js";
import Tag from "../../ui/Tag.jsx";
import EditEmailForm from "./EditEmailForm.jsx";
import { useGetUser } from "../authentication/useGetUser.js";
import styled from "styled-components";
import { MdAttachMoney } from "react-icons/md";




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




const EmailRow = ({ email }) => {
  const { email_password_id, email: itmail ,password ,status , first_name , last_name,Paymentstatus} = email;
  const [showEditForm, setShowEditForm] = useState(false);
  const {  user } = useGetUser();


  const queryClient = useQueryClient()

const {isLoading:isDeleting, mutate:Delete} = useMutation(
  {
    mutationFn:deleteEmail,
    onSuccess:()=>{
        toast.success("Email successfully deleted")

        queryClient.invalidateQueries({
          queryKey:['GetAllEmails'],
        })
    },
    onError:(err)=>{
      toast.error(err.message)
    }
  }
)

const {isLoading:isValidating, mutate:Validate} = useMutation(
  {
    mutationFn:ValidateEmail,
    onSuccess:()=>{
        toast.success("Email successfully Validated")

        queryClient.invalidateQueries({
          queryKey:['GetAllEmails'],
        })
    },
    onError:(err)=>{
      toast.error(err.message)
    }
  }
)
const {isLoading:isPaying, mutate:Pay} = useMutation(
  {
    mutationFn:PayEmail,
    onSuccess:()=>{
        toast.success("Email successfully payed")

        queryClient.invalidateQueries({
          queryKey:['GetAllEmails'],
        })
    },
    onError:(err)=>{
      toast.error(err.message)
    }
  }
)




const statusToTagName = {
  "pending": "blue",
  "confirmed": "green",
  "verse": "silver",
};
const statusOfPayment = {
  "unpayed": "silver",
  "payed": "green",
  "verse": "silver",
};

  return (
    <>
      <Table.Row>
        
          <span>{email_password_id}</span>

          <Stacked>
          <span>{first_name}</span>
          <span>{last_name}</span>
          </Stacked>
        
        
          <span>{itmail}</span>

        
        
          <span>{password}</span>
        
          <Tag type={statusToTagName[status]}>{status.replace("-", " ")}</Tag>
          <Tag type={statusOfPayment[Paymentstatus]}>{Paymentstatus.replace("-", " ")}</Tag>
        <Row spacebtw="no" type="horizontal">
        {user.role==='admin' && <input 
          type="checkbox" 
          onChange={() => Validate(email_password_id)} 
          disabled={isValidating}
          checked={status !== 'pending'}

          
        />}
          <button onClick={() => setShowEditForm(!showEditForm)}>
            <HiPencil />
          </button>
          <button onClick={() => Delete(email_password_id)} disabled={isDeleting}>
            <HiTrash />
          </button>
          {user.role==='admin' && <button onClick={() => Pay(email_password_id)} disabled={isPaying}>
            <MdAttachMoney />
          </button>}

        </Row>
      </Table.Row>
      {showEditForm && (
        <EditEmailForm
          EmailObject={email}
          onCloseEdit={() => setShowEditForm(false)}
        />
      )}
    </>
  );
};

export default EmailRow;
