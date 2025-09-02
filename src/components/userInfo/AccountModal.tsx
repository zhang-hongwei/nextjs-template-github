import React from "react";
import Modal from "@/components/modal";
import {
  Stack,
  Button,
  FormControl,
  FormLabel,
  OutlinedInput,
  FormHelperText,
  Box,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import InfoItem from "./InfoItem";
import ChangePasswordModal from "./ChangePasswordModal";

type AccountFormValues = {
  accountName: string;
  accountEmail: string;
};

type AccountModalProps = {
  open: boolean;
  onClose: () => void;
  defaultValues?: Partial<AccountFormValues>;
  onSave?: (values: AccountFormValues) => void;
};

const AccountModal: React.FC<AccountModalProps> = ({
  open,
  onClose,
  defaultValues = {},
  onSave,
}) => {
  const { control, handleSubmit, reset } = useForm<AccountFormValues>({
    defaultValues: {
      accountName: defaultValues.accountName || "",
      accountEmail: defaultValues.accountEmail || "",
    },
  });

  const [openModifyPassword, setOpenModifyPassword] = React.useState(false);

  const submit = (data: AccountFormValues) => {
    onSave && onSave(data);
    onClose();
    reset();
  };

  const handleClick = () => {
    setOpenModifyPassword(true);
  };

  return (
    <>
      <Modal title="账号信息" open={open} onClose={onClose}>
        <Stack direction={"row"}>
          <InfoItem label="账号名称" value={defaultValues.accountName} />
          <InfoItem label="账号邮箱" value={defaultValues.accountEmail} />
        </Stack>

        <Button variant="text" onClick={handleClick}>
          修改密码
        </Button>

        <form onSubmit={handleSubmit(submit)}>
          <Stack spacing={2}>
            <Controller
              name="accountName"
              control={control}
              rules={{ required: "请输入账号名称" }}
              render={({ field, fieldState }) => (
                <FormControl fullWidth size="small" error={!!fieldState.error}>
                  <FormLabel>账号名称</FormLabel>
                  <OutlinedInput {...field} />
                  {fieldState.error && (
                    <FormHelperText>{fieldState.error.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />

            <Controller
              name="accountEmail"
              control={control}
              rules={{
                required: "请输入账号邮箱",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "邮箱格式不正确",
                },
              }}
              render={({ field, fieldState }) => (
                <FormControl fullWidth size="small" error={!!fieldState.error}>
                  <FormLabel>账号邮箱</FormLabel>
                  <OutlinedInput {...field} />
                  {fieldState.error && (
                    <FormHelperText>{fieldState.error.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />
          </Stack>
        </form>
      </Modal>

      <ChangePasswordModal
        open={openModifyPassword}
        onClose={() => setOpenModifyPassword(false)}
        title="修改密码"
      ></ChangePasswordModal>
    </>
  );
};

export default AccountModal;
