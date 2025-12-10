import styled from "styled-components";
import Form from "../../ui/Form";
import Heading from "../../ui/Heading";
import Input from "../../ui/Input";
import Button from "../../ui/Button";
import { useMoveBack } from "../../hooks/useMoveBack";
import { Controller, useForm } from "react-hook-form";
import { useGetOrderFullInfo } from "./useGetOrderFullInfo";
import { useEffect, useState } from "react";
import useEditOrderInfo from "./useEditOrderInfo";
import { useTranslation } from "react-i18next";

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

const EditBookingForm = () => {
  const { orderfullinfo, isLoading } = useGetOrderFullInfo();
  const { mutate, isEditing } = useEditOrderInfo();
  const [formData, setFormData] = useState(null);
  const { register, handleSubmit, control, formState, setValue } = useForm();
  const { errors } = formState;
  const moveBack = useMoveBack();
  const { t } = useTranslation();

  useEffect(() => {
    if (!isLoading && orderfullinfo) {
      const {
        first_name,
        last_name,
        phone_1,
        birthDate,
        gender,
        nationality,
        wilaya,
        common,
        email,
        adress,
        status,
        total_Amount,
        expirationDate,
      } = orderfullinfo;

      setFormData({
        first_name,
        last_name,
        phone_1,
        birthDate: birthDate ? new Date(birthDate) : null,
        gender,
        nationality,
        wilaya,
        common,
        email,
        adress,
        status,
        total_Amount,
        expirationDate: expirationDate ? new Date(expirationDate) : null,
      });
    }
  }, [isLoading, orderfullinfo]);

  useEffect(() => {
    if (formData) {
      Object.entries(formData).forEach(([key, value]) => {
        setValue(key, value);
      });
    }
  }, [formData, setValue]);

  const onSubmit = (data) => {
    console.log("awwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww", {
      ...data,
      order_id: orderfullinfo.id,
    });
    mutate({ ...data, id: orderfullinfo.id });
  };

  return (
    <>
      {!isLoading && formData && (
        <Form onSubmit={handleSubmit(onSubmit)}>
          {/* //address form inputs */}
          <Heading as="h2">{t("Address information")}</Heading>

          <FormRow>
            <Label htmlFor="wilaya">{t("Wilaya")}</Label>
            <Input
              type="text"
              id="wilaya"
              {...register("wilaya", {
                required: t("Wilaya is required"),
              })}
            />
            {errors?.wilaya?.message && <Error>{errors.wilaya.message}</Error>}
          </FormRow>
          <FormRow>
            <Label htmlFor="common">{t("Common")}</Label>
            <Input
              type="text"
              id="common"
              {...register("common", {
                required: t("Common is required"),
              })}
            />
            {errors?.common?.message && <Error>{errors.common.message}</Error>}
          </FormRow>
          <FormRow>
            <Label htmlFor="adress">{t("Address")}</Label>
            <Input
              type="text"
              id="adress"
              {...register("adress", {
                required: t("Address is required"),
              })}
            />
            {errors?.adress?.message && <Error>{errors.adress.message}</Error>}
          </FormRow>

          {/* // Client form data */}
          <Heading as="h2">{t("Client information")}</Heading>

          <FormRow>
            <Label htmlFor="first_name">{t("First Name")}</Label>
            <Input
              type="text"
              id="first_name"
              {...register("first_name", {
                required: t("First Name is required"),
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
              {...register("last_name", {
                required: t("Last Name is required"),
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
              {...register("email", {
                required: t("Email is required"),
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: t("Invalid email format (must include '@')"),
                },
              })}
            />
            {errors?.email?.message && <Error>{errors.email.message}</Error>}
          </FormRow>

          <FormRow>
            <Label htmlFor="gender">{t("Gender")}</Label>
            <Input
              type="text"
              id="gender"
              {...register("gender", {
                required: t("Gender is required"),
              })}
            />
            {errors?.gender?.message && <Error>{errors.gender.message}</Error>}
          </FormRow>

          <FormRow>
            <Label htmlFor="phone_1">{t("Phone 1")}</Label>
            <Input
              type="text"
              id="phone_1"
              {...register("phone_1", {
                required: t("Phone Number is required"),
                validate: (value) => {
                  if (!value) {
                    return t("Phone number is required");
                  }

                  const isValidLength = value.toString().length === 10;
                  const isValidPrefix =
                    value.toString().startsWith("05") ||
                    value.toString().startsWith("06") ||
                    value.toString().startsWith("07");

                  if (!isValidLength) {
                    return t("Phone number must be 10 digits long");
                  }

                  if (!isValidPrefix) {
                    return t("Phone number must start with 05, 06, or 07");
                  }

                  return undefined; // No error if valid
                },
              })}
            />
            {errors?.phone_1?.message && <Error>{errors.phone_1.message}</Error>}
          </FormRow>
          <FormRow>
            <Label htmlFor="phone_2">{t("Phone 2")}</Label>
            <Input
 type="text"
 id="phone_2"
 {...register("phone_2", {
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
       return t("Phone number must be 10 digits long");
     }

     if (!isValidPrefix) {
       return t("Phone number must start with 05, 06, or 07");
     }

     return undefined; // No error if valid
   },
 })}
/>
{errors?.phone_2?.message && <Error>{errors.phone_2.message}</Error>}
</FormRow>

<FormRow>
 <Label htmlFor="nationality">{t("Nationality")}</Label>
 <Input
   type="text"
   id="nationality"
   {...register("nationality", {
     required: t("Nationality is required"),
   })}
 />
 {errors?.nationality?.message && <Error>{errors.nationality.message}</Error>}
</FormRow>

<FormRow>
 <Label htmlFor="birthDate">{t("Birthdate")}</Label>
 <Controller
   name="birthDate"
   control={control}
   defaultValue={formData.birthDate}
   rules={{ required: t("Birthdate is required") }}
   render={({ field }) => (
     <Input
       type="date"
       id="birthDate"
       value={field.value ? field.value.toISOString().split("T")[0] : ""}
       onChange={field.onChange}
     />
   )}
 />
 {errors?.birthDate?.message && <Error>{errors.birthDate.message}</Error>}
</FormRow>

{/* // order input form */}
<Heading as="h2">{t("Order information")}</Heading>

<FormRow>
 <Label htmlFor="total_Amount">{t("Total Amount")}</Label>
 <Input
   type="number"
   id="total_Amount"
   {...register("total_Amount", {
     required: t("Total Amount is required"),
   })}
 />
 {errors?.total_Amount?.message && <Error>{errors.total_Amount.message}</Error>}
</FormRow>

<FormRow>
 <Label htmlFor="expirationDate">{t("Expiration Date")}</Label>
 <Controller
   name="expirationDate"
   control={control}
   defaultValue={formData.expirationDate}
   rules={{ required: t("Expiration Date is required") }}
   render={({ field }) => (
     <Input
       type="date"
       id="expirationDate"
       value={field.value ? field.value.toISOString().split("T")[0] : ""}
       onChange={field.onChange}
     />
   )}
 />
 {errors?.expirationDate?.message && (
   <Error>{errors.expirationDate.message}</Error>
 )}
</FormRow>

<FormRow>
 {/* type is an HTML attribute! */}
 <Button variation="secondary" type="reset" onClick={moveBack}>
   {t("Cancel")}
 </Button>
 <Button disabled={isEditing}>{t("Update Order")}</Button>
</FormRow>
</Form>
     )}
   </>
 );
};

export default EditBookingForm;