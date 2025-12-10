import { useTranslation } from 'react-i18next'; // Import useTranslation hook
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import useEditOrderImages from "./useEditOrderImages";
import Button from "@/ui/Button";
import { useMoveBack } from "@/hooks/useMoveBack";
import Form from "@/ui/Form";
import FormRow from "@/ui/FormRow";
import FileInput from "@/ui/FileInput";
import styled from "styled-components";
import { useGetOrderFullInfo } from "./useGetOrderFullInfo";

const Label = styled.label`
  font-weight: 500;
`;

const EditBookingImagesForm = () => {
    const { t } = useTranslation(); // Initialize translation hook
    const { isLoading } = useGetOrderFullInfo();
    const { EditOrderId } = useParams();
    const { register, handleSubmit } = useForm();
    const moveBack = useMoveBack();
    const { mutate, isEditingImages } = useEditOrderImages();

    const onSubmit = (data) => {
        mutate({
            order_id: EditOrderId,
            front_image: data.front_image[0],
            back_image: data.back_image[0],
        });
    }

    return (
        <>
            {!isLoading &&
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <FormRow>
                        <Label htmlFor="front_image">{t('Front Image Passport')}</Label>
                        <FileInput type="file" id="front_image" accept="image/*" disabled={isEditingImages} {...register('front_image', { required: t('You need to upload image') })} />
                    </FormRow>

                    <FormRow>
                        <Label htmlFor="back_image">{t('Back Image Passport')}</Label>
                        <FileInput type="file" id="back_image" accept="image/*" disabled={isEditingImages} {...register('back_image', { required: t('You need to upload image') })} />
                    </FormRow>

                    <FormRow>
                        <Button variation="secondary" type="reset" onClick={moveBack}>
                            {t('Cancel')}
                        </Button>
                        <Button disabled={isEditingImages}>{t('Update Images')}</Button>
                    </FormRow>
                </Form>
            }
        </>
    )
}

export default EditBookingImagesForm;
