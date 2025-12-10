import { useState } from "react";
import { useTranslation } from 'react-i18next';

import Button from "../../ui/Button";
// import FileInput from "../../ui/FileInput";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import useUpdateUserInfo from "./useUpdateUserInfo";
import { useGetUser } from "./useGetUser";
import SpinnerMini from "../../ui/SpinnerMini";
import toast from "react-hot-toast";

function UpdateUserDataForm() {
  const { user } = useGetUser();
  const { first_name, last_name, email } = user;

  const [firstname, setfirstname] = useState(first_name);
  const [lastname, setlastname] = useState(last_name);

  const { mutate, isLoading } = useUpdateUserInfo();
  const { t } = useTranslation();

  function handleSubmit(e) {
    e.preventDefault();
    if (!firstname && !lastname) return;

    try {
      console.log('first name and last name that will be in the mutate function', firstname, lastname);
      mutate({ firstname, lastname });
    } catch (error) {
      console.error('Error during login:', error);
      toast.error('Failed to login. Please check your credentials and try again.');
    }
  }

  function handleCancel() {
    setfirstname(first_name);
    setlastname(last_name);
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormRow label={t('Email address')}>
        <Input value={email} disabled />
      </FormRow>
      <FormRow label={t('First Name')}>
        <Input
          type="text"
          value={firstname}
          onChange={(e) => setfirstname(e.target.value)}
          id="first_name"
        />
      </FormRow>
      <FormRow label={t('Last Name')}>
        <Input
          type="text"
          value={lastname}
          onChange={(e) => setlastname(e.target.value)}
          id="last_name"
        />
      </FormRow>
      {/* <FormRow label="Avatar image">
        <FileInput
          id="avatar"
          accept="image/*"
          onChange={(e) => setAvatar(e.target.files[0])}
        />
      </FormRow> */}
      <FormRow>
        <Button type="reset" onClick={handleCancel} variation="secondary">
          {t('Cancel')}
        </Button>
        <Button>{!isLoading ? t('Update account') : <SpinnerMini />}</Button>
      </FormRow>
    </Form>
  );
}

export default UpdateUserDataForm;
