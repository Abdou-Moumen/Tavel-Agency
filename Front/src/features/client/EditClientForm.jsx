import styled from "styled-components";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
//import FileInput from "../../ui/FileInput";
//import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from 'react-i18next';

import toast from "react-hot-toast";

import { EditClient } from "../../services/apiClient";


const FormRow = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 24rem 1fr 1.2fr;
  gap: 2.4rem;

  padding: 1.2rem 0;

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.4rem;
  color: var(--color-red-700);
`;

function EditClientForm({ClientObject,onCloseEdit}) {
  const { t } = useTranslation();
  const {register , handleSubmit  ,formState} = useForm({
    defaultValues:ClientObject
  });

  const {errors} = formState;

  const queryClient=useQueryClient()

  const {mutate,isLoading:isEditing} = useMutation({
    mutationFn:EditClient,
    onSuccess:()=>{
      toast.success("Client have been Edited");
      queryClient.invalidateQueries({
        queryKey:['GetAllClients']
      })
      //reset()
      onCloseEdit()
    },
    onError:(err)=>toast.error(err.message)
  })




  //TODO uncommet the contect becouse you nedd it 
  function onSubmit(data){
    console.log ('this is the data getting from edit form ' , data)
    console.log ('this is the data getting from edit form with id added ' , {...data,id:ClientObject.id})
    mutate(data)
    //to upload image i gues it works like this 
    //mutate({...data,image:data.image[0]})
  }

  // function onError(error){
  //   /console.log(error)
  // }

  function CancelEditing (){
    onCloseEdit()
  }



  return (
    // handle submit also have onError function that will send the errors to it
    <Form onSubmit={handleSubmit(onSubmit)} >
      <FormRow>
        <Label htmlFor="first_name">{t("First Name")}</Label>
        <Input
          type="text"
          id="first_name"
          disabled={isEditing}
          {...register("first_name", {
            required: t("First Name is required")
          })}
        />
        {errors?.first_name?.message && (
          <Error>{errors.first_name.message}</Error>
        )}
      </FormRow>

      <FormRow>
        <Label htmlFor="last_name">{t("Last Name")}</Label>
        <Input
          type="text"
          id="last_name"
          disabled={isEditing}
          {...register("last_name", {
            required: t("Last Name is required")
          })}
        />
        {errors?.last_name?.message && (
          <Error>{errors.last_name.message}</Error>
        )}
      </FormRow>

      <FormRow>
        <Label htmlFor="email">{t("Email")}</Label>
        <Input
          type="text"
          id="email"
          disabled
          {...register("email", {
            required: t("Email is required"),
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: t("Invalid email format (must include '@')")
            }
          })}
        />
        {errors?.email?.message && <Error>{errors.email.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="gender">{t("Gender")}</Label>
        <Input
          type="text"
          id="gender"
          disabled={isEditing}
          {...register("gender", {
            required: t("Gender is required")
          })}
        />
        {errors?.gender?.message && <Error>{errors.gender.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="phone_1">{t("Phone 1")}</Label>
        <Input
          type="text"
          id="phone_1"
          disabled={isEditing}
          {...register("phone_1", {
            required: t("Phone 1 is required"),
            validate: (value) => {
              if (!value) {
                return t("Contact number is required");
              }

              const isValidLength = value.toString().length === 10;
              const isValidPrefix =
                value.toString().startsWith("05") ||
                value.toString().startsWith("06") ||
                value.toString().startsWith("07");

              if (!isValidLength) {
                return t("Contact number must be 10 digits long");
              }

              if (!isValidPrefix) {
                return t("Contact number must start with 05, 06, or 07");
              }

              return undefined; // No error if valid
            }
          })}
        />
        {errors?.phone_1?.message && <Error>{errors.phone_1.message}</Error>}
      </FormRow>
      <FormRow>
        <Label htmlFor="phone_2">{t("Phone 2")}</Label>
        <Input type="text" id="phone_2" disabled={isEditing} {...register("phone_2",{
          
          validate: (value) => {
            if (!value) {
              return true;
            }

            const isValidLength = value.toString().length === 10;
            const isValidPrefix =
              value.toString().startsWith("05") ||
              value.toString().startsWith("06") ||
              value.toString().startsWith("07");

            if (!isValidLength) {
              return t("Contact number must be 10 digits long");
            }

            if (!isValidPrefix) {
              return t("Contact number must start with 05, 06, or 07");
            }

            return undefined; // No error if valid
          },
        })} />
        {errors?.phone_2?.message && <Error>{errors.phone_2.message}</Error>}
      </FormRow>
      <FormRow>
        <Label htmlFor="nationality">{t("Nationality")}</Label>
        <Input type="text" id="nationality" disabled={isEditing} {...register("nationality",{
          required:t('nationality  is required')
        })} />
        {errors?.nationality?.message && <Error>{errors.nationality.message}</Error>}
      </FormRow>
      <FormRow>
        <Label htmlFor="birthDate">{t('Birthday')}</Label>
        <Input type="text" id="birthDate" disabled={isEditing} {...register("birthDate",{
          required:t('Birthday is required')
        })} />
        {errors?.birthDate?.message && <Error>{errors.birthDate.message}</Error>}
      </FormRow>
        
      {/* <FormRow>
        <Label htmlFor="contect">Contect</Label>
        <Input type="text" id="contect" disabled={isEditing}  {...register("contect",{
          required:'Contect Number is required',
          validate: (value) => {
            if (!value) {
              return "Contact number is required";
            }
    
            const isValidLength = value.toString().length === 10;
            const isValidPrefix = value.toString().startsWith("05") ||
                                  value.toString().startsWith("06") ||
                                  value.toString().startsWith("07");
    
            if (!isValidLength) {
              return "Contact number must be 10 digits long";
            }
    
            if (!isValidPrefix) {
              return "Contact number must start with 05, 06, or 07";
            }
    
            return undefined; // No error if valid
          },
        })} />
        {errors?.contect?.message && <Error>{errors.contect.message}</Error>}
      </FormRow> */}

      {/* <FormRow>
        <Label htmlFor="description">Description for website</Label>
        <Textarea type='number'  id="description" defaultValue="" />
      </FormRow> */}

      {/* <FormRow>
        <Label htmlFor="image">Cabin photo</Label>
        <FileInput id="image" accept="image/*" disabled={isCreating} {...register('image',{
          required:'You need to upload image'
        })} />
      </FormRow> */}

      <FormRow>
        <Button variation="secondary" type="reset" onClick={CancelEditing}>
          {t("Cancel")}
        </Button>
        <Button disabled={isEditing}>{t("Edit Client")}</Button>
      </FormRow>
    </Form>
  );
}

export default EditClientForm;
