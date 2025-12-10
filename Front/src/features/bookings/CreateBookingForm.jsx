import styled from "styled-components";
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Heading from "../../ui/Heading";
import { useMoveBack } from "../../hooks/useMoveBack";
import { addOrder } from "../../services/apiOrders";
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

function CreateBookingForm() {
  const { register, handleSubmit, reset, formState } = useForm();
  const { errors } = formState;
  const queryClient = useQueryClient();
  const { mutate, isLoading: isCreating } = useMutation({
    mutationFn: addOrder,
    onSuccess: () => {
      toast.success("Order have been created");
      queryClient.invalidateQueries({
        queryKey: ['GetAllOrders']
      });
      reset();
    },
    onError: (err) => toast.error(err.message)
  });
  const moveBack = useMoveBack();
  const { t } = useTranslation();

  function onSubmit(data) {
    mutate({ ...data, back_image: data.back_image[0], front_image: data.front_image[0] });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      {/* //address form inputs */}
      <Heading as="h2">{t("Address information")}</Heading>

      <FormRow>
        <Label htmlFor="wilaya">{t("Wilaya")}</Label>
        <Input
          type="text"
          id="wilaya"
          disabled={isCreating}
          {...register("wilaya", {
            required: t("Wilaya is required")
          })}
        />
        {errors?.wilaya?.message && <Error>{errors.wilaya.message}</Error>}
      </FormRow>
      <FormRow>
        <Label htmlFor="common">{t("Common")}</Label>
        <Input
          type="text"
          id="common"
          disabled={isCreating}
          {...register("common", {
            required: t("Common is required")
          })}
        />
        {errors?.common?.message && <Error>{errors.common.message}</Error>}
      </FormRow>
      <FormRow>
        <Label htmlFor="adress">{t("Address")}</Label>
        <Input
          type="text"
          id="adress"
          disabled={isCreating}
          {...register("adress", {
            required: t("Address is required")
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
          disabled={isCreating}
          {...register("first_name", {
            required: t("First Name is required")
          })}
        />
        {errors?.first_name?.message && <Error>{errors.first_name.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="last_name">{t("Last Name")}</Label>
        <Input
          type="text"
          id="last_name"
          disabled={isCreating}
          {...register("last_name", {
            required: t("Last Name is required")
          })}
        />
        {errors?.last_name?.message && <Error>{errors.last_name.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="email">{t("Email")}</Label>
        <Input
          type="text"
          id="email"
          disabled={isCreating}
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
          disabled={isCreating}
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
          disabled={isCreating}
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
            }
          })}
        />
        {errors?.phone_1?.message && <Error>{errors.phone_1.message}</Error>}
      </FormRow>
      <FormRow>
        <Label htmlFor="phone_2">{t("Phone 2")}</Label>
        <Input
          type="text"
          id="phone_2"
          disabled={isCreating}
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
            }
          })}
        />
        {errors?.phone_2?.message && <Error>{errors.phone_2.message}</Error>}
      </FormRow>
      <FormRow>
        <Label htmlFor="nationality,">{t("Nationality")}</Label>
<Input
type="text"
id="nationality"
disabled={isCreating}
{...register("nationality", {
required: t("Nationality is required")
})}
/>
{errors?.nationality?.message && <Error>{errors.nationality.message}</Error>}
</FormRow>
<FormRow>
    <Label htmlFor="birthDate">{t("Birthdate")}</Label>
    <Input
      type="date"
      id="birthDate"
      disabled={isCreating}
      {...register("birthDate", {
        required: t("Birthdate is required")
      })}
    />
    {errors?.birthDate?.message && <Error>{errors.birthDate.message}</Error>}
  </FormRow>

  <FormRow>
    <Label htmlFor="front_image">{t("Front Image Passport")}</Label>
    <FileInput
      type="file"
      id="front_image"
      accept="image/*"
      disabled={isCreating}
      {...register('front_image', {
        required: t("You need to upload image")
      })}
    />
  </FormRow>

  <FormRow>
    <Label htmlFor="back_image">{t("Back Image Passport")}</Label>
    <FileInput
      type="file"
      id="back_image"
      accept="image/*"
      disabled={isCreating}
      {...register('back_image', {
        required: t("You need to upload image")
      })}
    />
  </FormRow>

  {/* // order input form */}
  <Heading as="h2">{t("Order information")}</Heading>

  <FormRow>
    <Label htmlFor="total_Amount">{t("Total Amount")}</Label>
    <Input
      type="number"
      id="total_Amount"
      disabled={isCreating}
      {...register("total_Amount", {
        required: t("Total Amount is required")
      })}
    />
    {errors?.total_Amount?.message && <Error>{errors.total_Amount.message}</Error>}
  </FormRow>

  <FormRow>
    <Label htmlFor="expirationDate">{t("Expiration Date")}</Label>
    <Input
      type="date"
      id="expirationDate"
      disabled={isCreating}
      {...register("expirationDate", {
        required: t("Expiration Date is required")
      })}
    />
    {errors?.expirationDate?.message && <Error>{errors.expirationDate.message}</Error>}
  </FormRow>

  <FormRow>
    <Button variation="secondary" type="reset" onClick={moveBack}>
      {t("Cancel")}
    </Button>
    <Button disabled={isCreating}>{t("Add Order")}</Button>
  </FormRow>
</Form>
);
}
export default CreateBookingForm;