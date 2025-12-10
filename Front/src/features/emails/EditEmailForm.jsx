import styled from "styled-components";
import { useTranslation } from 'react-i18next';
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { EditEmail } from "../../services/apiAgency.js";
import Input from "../../ui/Input.jsx";
import Button from "../../ui/Button.jsx";
import Form from "../../ui/Form.jsx";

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

const EditEmailForm = ({ EmailObject, onCloseEdit }) => {
    const { t } = useTranslation();
    const { register, handleSubmit, formState } = useForm({
        defaultValues: EmailObject
    });

    const { errors } = formState;

    const queryClient = useQueryClient();

    const { mutate, isLoading: isEditing } = useMutation({
        mutationFn: EditEmail,
        onSuccess: () => {
            toast.success(t("Client have been Edited"));
            queryClient.invalidateQueries({
                queryKey: ['GetAllEmails']
            });
            onCloseEdit();
        },
        onError: (err) => toast.error(err.message)
    });

    function CancelEditing() {
        onCloseEdit();
    }

    function onSubmit(data) {
        console.log('//////////////////////// edit data ', data);
        mutate({ id: data.email_password_id, email: data.email, password: data.password });
    }

    return (
        <Form onSubmit={handleSubmit(onSubmit)}>

            <FormRow>
                <Label htmlFor="email">{t("Email")}</Label>
                <Input type="text" id="email" disabled={isEditing} {...register("email", {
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
                <Input type="text" id="password" disabled={isEditing} {...register("password", {
                    required: t("Password is required")
                })} />
                {errors?.password?.message && <Error>{errors.password.message}</Error>}
            </FormRow>

            <FormRow>
                <Button variation="secondary" type="reset" onClick={CancelEditing}>
                    {t("Cancel")}
                </Button>
                <Button disabled={isEditing}>{t("Edit Email")}</Button>
            </FormRow>

        </Form>
    );
}

export default EditEmailForm;
