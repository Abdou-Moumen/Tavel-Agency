import { useForm } from "react-hook-form";
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import styled from "styled-components";
import Spinner from "../../ui/Spinner";
import usePayOrder from "./usePayOrder";
import { useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next'; // Importing useTranslation hook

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

const BookingCheckinForm = () => {
  const { register , handleSubmit  , formState } = useForm();
  const navigate= useNavigate();
  const { errors } = formState;
  const { Addpayment , isLoading:isCreating , isError , error , CheckOrderId } = usePayOrder();
  const { t } = useTranslation(); // Using useTranslation hook to access t function

  if (isCreating) {
    return <Spinner/>;
  } else if (isError) {
    return <p>{error.message}</p>;
  }

  function onSubmit(data) {
    Addpayment({ ...data, id: CheckOrderId });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow>
        <Label htmlFor="paymentAmount">{t('Payment Amount')}</Label>
        <Input type="number" id="paymentAmount" disabled={isCreating} {...register("paymentAmount", { required: t('Payment Amount is required') })} />
        {errors?.paymentAmount?.message && <Error>{errors.paymentAmount.message}</Error>}
      </FormRow>
      <FormRow>
        <Label htmlFor="paymentMethod">{t('Payment Method')}</Label>
        <Input type="text" id="paymentMethod" disabled={isCreating} {...register("paymentMethod", { required: t('Payment Method is required') })} />
        {errors?.paymentMethod?.message && <Error>{errors.paymentMethod.message}</Error>}
      </FormRow>
      <FormRow>
        <Button variation="secondary" type="reset" onClick={() => navigate('/orders')}>
          {t('Cancel')}
        </Button>
        <Button disabled={isCreating}>{t('Add Payment')}</Button>
      </FormRow>
    </Form>
  );
}

export default BookingCheckinForm;
