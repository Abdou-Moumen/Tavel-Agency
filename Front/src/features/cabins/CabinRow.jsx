import { useMutation, useQueryClient } from "@tanstack/react-query";
import styled from "styled-components";
import { deleteUser } from "../../services/apiUsers";
import toast from "react-hot-toast";
import { useState } from "react";
import EditCabinForm from "./EditCabinForm";
import { HiPencil, HiTrash } from "react-icons/hi";
import Row from "../../ui/Row";
import Tag from "../../ui/Tag";

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 0.6fr 1.2fr 1.2fr  1.2fr 1fr 1fr 1.4fr;
  column-gap: 2.4rem;
  align-items: center;
  padding: 1.4rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }
`;

// const Img = styled.img`
//   display: block;
//   width: 6.4rem;
//   aspect-ratio: 3 / 2;
//   object-fit: cover;
//   object-position: center;
//   transform: scale(1.5) translateX(-7px);
// `;

// const Cabin = styled.div`
//   font-size: 1.6rem;
//   font-weight: 600;
//   color: var(--color-grey-600);
//   font-family: "Sono";
// `;

// const Price = styled.div`
//   font-family: "Sono";
//   font-weight: 600;
// `;

// const Discount = styled.div`
//   font-family: "Sono";
//   font-weight: 500;
//   color: var(--color-green-700);
// `;


const CabinRow = ({user}) => {

  


  const {id,first_name,last_name,email,contact,role} =user
  const [showEditForm,setShowEditForm]=useState(false)

  const queryClient = useQueryClient()


  const statusToTagName = {
    "employee": "blue",
    "agency": "green",
    
  };


  ////*TODO if error happen add make it like this  mutationFn: (id) => deleteUser(id)
  const {isLoading:isDeleting, mutate} = useMutation(
    {
      mutationFn:deleteUser,
      onSuccess:()=>{
          toast.success("user successfully deleted")

          queryClient.invalidateQueries({
            queryKey:['UsersList'],
          })
      },
      onError:(err)=>{
        toast.error(err.message)
      }
    }
  )


console.log(user)
  return (
    <>
    <TableRow>
      <div>{id}</div>
      <div>{first_name}</div>
      <div>{last_name}</div>
      <div><Tag type={statusToTagName[role]}>{role.replace("-", " ")}</Tag></div>
      <div>{email}</div>
      <div>{contact}</div>
      <Row spacebtw='no' type='horizontal'>

      <button onClick={()=>setShowEditForm((showEditForm)=>!showEditForm)} ><HiPencil/></button>
      <button onClick={()=>mutate(id)} disabled={isDeleting}><HiTrash/></button>
      
      </Row>

    </TableRow>
      {showEditForm && <EditCabinForm UserObject={user} onCloseEdit={()=>setShowEditForm((showEditForm)=>!showEditForm)} />}
    </>
  )
}

export default CabinRow
