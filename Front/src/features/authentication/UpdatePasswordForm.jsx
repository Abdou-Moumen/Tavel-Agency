import { useForm } from "react-hook-form";
import { useTranslation } from 'react-i18next';

import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import useUpdatePassword from "./useUpdatePassword";
import SpinnerMini from "@/ui/SpinnerMini";

function UpdatePasswordForm() {
  const { register, handleSubmit, formState, getValues, reset } = useForm();
  const { errors } = formState;

  const { mutate, isLoading } = useUpdatePassword();
  const { t } = useTranslation();

  function onSubmit({ new_password }) {
    console.log('new_password is', new_password);
    mutate({ new_password });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow
        label={t('Password (min 8 characters)')}
        error={errors?.new_password?.message}
      >
        <Input
          type="password"
          id="new_password"
          disabled={isLoading}
          {...register("new_password", {
            required: t('This field is required'),
            minLength: {
              value: 8,
              message: t('Password needs a minimum of 8 characters'),
            },
          })}
        />
      </FormRow>

      <FormRow
        label={t('Confirm password')}
        error={errors?.passwordConfirm?.message}
      >
        <Input
          type="password"
          id="passwordConfirm"
          disabled={isLoading}
          {...register("passwordConfirm", {
            required: t('This field is required'),
            validate: (value) =>
              getValues().new_password === value || t('Passwords need to match'),
          })}
        />
      </FormRow>
      <FormRow>
        <Button onClick={reset} type="reset" variation="secondary">
          {t('Cancel')}
        </Button>
        <Button>{!isLoading ? t('Update password') : <SpinnerMini />}</Button>
      </FormRow>
    </Form>
  );
}

export default UpdatePasswordForm;
