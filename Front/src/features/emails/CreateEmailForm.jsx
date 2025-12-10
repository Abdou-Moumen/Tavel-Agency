import styled from "styled-components";
import Form from "../../ui/Form.jsx";
import { useForm } from "react-hook-form";
import Heading from "../../ui/Heading.jsx";
import Input from "../../ui/Input.jsx";
import Button from "../../ui/Button.jsx";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useMoveBack } from "../../hooks/useMoveBack.js";
import { CreateEmail } from "../../services/apiAgency.js";
import { useParams } from "react-router-dom";
import { useTranslation } from 'react-i18next'; // Importing useTranslation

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

const CreateEmailForm = () => {
    const { register, handleSubmit, reset, formState } = useForm();
    const { errors } = formState;
    const moveBack = useMoveBack();
    const { AgencyId } = useParams();
    const queryClient = useQueryClient();
    const { t } = useTranslation(); // Using the translation hook

    const { mutate, isLoading: isCreating } = useMutation({
        mutationFn: CreateEmail,
        onSuccess: () => {
            toast.success(t("Email have been created")); // Using translation for success message
            queryClient.invalidateQueries({
                queryKey: ['GetAllEmails']
            });
            queryClient.invalidateQueries({
                queryKey: ['GetAllEmails', AgencyId]
            });
            reset();
        },
        onError: (err) => toast.error(err.message)
    });

    function onSubmit(data) {
        console.log('this is the data of email form : ', data);
        console.log(AgencyId);
        if (AgencyId) {
            mutate({ ...data, AgencyId });
        } else {
            mutate(data);
        }
    }

    return (
        <Form onSubmit={handleSubmit(onSubmit)}>

            <Heading as="h2">{t("Email information")}</Heading>

            <FormRow>
                <Label htmlFor="email">{t("Email")}</Label>
                <Input type="text" id="email" disabled={isCreating} {...register("email", {
                    required: t("Email is required"),
                    pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: t("Invalid email format (must include '@')")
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
                <Button variation="secondary" type="reset" onClick={moveBack}>
                    {t("Cancel")}
                </Button>
                <Button disabled={isCreating}>{t("add Email")}</Button>
            </FormRow>

        </Form>
    );
}

export default CreateEmailForm;
