import { Button, Flex, Form, Modal, Typography } from "antd";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput } from "@/components/form/FormInput";
import { FormTextArea } from "@/components/form/FormTextArea";
import { useCreateCategory } from "@/hooks/category/useCreateCategory";
import { CREATE_CATEGORY_DEFAULT_VALUES } from "@/constants/category";
import { createCategorySchema } from "@/schemas/category/create.category.schema";
import type { CreateCategorySchema } from "@/schemas/category/create.category.schema";
import type { IDisclosure } from "@/interfaces/IDisclosure";

export const CreateCategoryModal = ({ open, onClose, reload }: IDisclosure) => {
  const { createCategory, loading } = useCreateCategory();
  const { control, reset, handleSubmit } = useForm<CreateCategorySchema>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: CREATE_CATEGORY_DEFAULT_VALUES,
    mode: "onTouched",
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const submit = handleSubmit((data) =>
    createCategory(data, () => {
      reload?.();
      handleClose();
    }),
  );

  const footer = (
    <Flex gap={12} justify="end">
      <Button onClick={handleClose}>Cancelar</Button>
      <Button type="primary" onClick={submit} loading={loading}>
        Registrar
      </Button>
    </Flex>
  );

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      centered
      width={500}
      footer={footer}
    >
      <Typography.Title level={4}>Crear categoría</Typography.Title>
      <Typography.Paragraph type="secondary">
        Complete los campos para crear una nueva categoría.
      </Typography.Paragraph>

      <Form layout="vertical" onFinish={submit}>
        <FormInput
          required
          control={control}
          name="name"
          label="Nombre"
          size="middle"
          style={{ height: "34px" }}
        />
        <FormTextArea
          showCount
          control={control}
          name="description"
          label="Descripción"
          autoSize={{ minRows: 5, maxRows: 5 }}
          size="middle"
          maxLength={255}
        />
      </Form>
    </Modal>
  );
};
