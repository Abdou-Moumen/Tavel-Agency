import styled from "styled-components";
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import { Controller, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser } from "../../services/apiUsers";
import toast from "react-hot-toast";
import Dropdown from "../../ui/Dropdown";
import { useTranslation } from 'react-i18next';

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

function CreateCabinForm({ onCloseModel }) {
  const { t } = useTranslation();
  const { register, handleSubmit, control, reset, formState } = useForm();
  const { errors } = formState;
  const queryClient = useQueryClient();

  const { mutate, isLoading: isCreating } = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      toast.success(t("User have been created"));
      queryClient.invalidateQueries({
        queryKey: ["UsersList"]
      });
      queryClient.invalidateQueries({
        queryKey: ["AgenciesList"]
      });
      reset();
      onCloseModel();
    },
    onError: (err) => toast.error(err.message)
  });

  function onSubmit(data) {
    mutate(data);
    //to upload image i guess it works like this 
    //mutate({...data,image:data.image[0]})
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)} type="modal">
      <FormRow>
        <Label htmlFor="first_name">{t("First Name")}</Label>
        <Input type="text" id="first_name" disabled={isCreating} {...register("first_name", {
          required: t("First Name is required")
        })} />
        {errors?.first_name?.message && <Error>{errors.first_name.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="last_name">{t("Last Name")}</Label>
        <Input type="text" id="last_name" disabled={isCreating} {...register("last_name", {
          required: t("Last Name is required")
        })} />
        {errors?.last_name?.message && <Error>{errors.last_name.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="role">{t("Role")}</Label>
        <Controller
          name="role"
          control={control}
          defaultValue=""
          rules={{ required: t("Role is required") }}
          render={({ field }) => (
            <Dropdown
              options={[
                { value: '', label: '' },
                { value: 'employee', label: t('Employee') },
                { value: 'agency', label: t('Agency') },
              ]}
              {...field}
            />
          )}
        />
        {errors?.role?.message && <Error>{errors.role.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="email">{t("Email")}</Label>
        <Input type="text" id="email" disabled={isCreating} {...register("email", {
          required: t("Email is required"),
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: t("Invalid email format (must include '@')"),
          }
        })} />
        {errors?.email?.message && <Error>{errors.email.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="password">{t("Password")}</Label>
        <Input type="text" id="password" disabled={isCreating} {...register("password", {
          required: t("Password is required")
        })} />
        {errors?.password?.message && <Error>{errors.password.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="contact">{t("Phone")}</Label>
        <Input type="text" id="contact" disabled={isCreating} {...register("contact", {
          required: t("Phone Number is required"),
          validate: (value) => {
            if (!value) {
              return t("Phone number is required");
            }

            const isValidLength = value.toString().length === 10;
            const isValidPrefix = value.toString().startsWith("05") ||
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
        })} />
        {errors?.contact?.message && <Error>{errors.contact.message}</Error>}
      </FormRow>

      <FormRow>
        <Button variation="secondary" type="reset" onClick={onCloseModel}>
          {t("Cancel")}
        </Button>
        <Button disabled={isCreating}>{t("Add User")}</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
