import React from "react";
import Modal from "@/components/modal";
import {
  Stack,
  Button,
  FormControl,
  FormLabel,
  OutlinedInput,
  FormHelperText,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";

type ChangePasswordForm = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

type ChangePasswordModalProps = {
  open: boolean;
  onClose: () => void;
  onChangePassword?: (oldPassword: string, newPassword: string) => void;
};

const passwordPattern = /^[A-Za-z0-9_]{6,12}$/;

const ChangePasswordModal: React.FC<ChangePasswordModalProps | any> = ({
  open,
  onClose,
  onChangePassword,
}) => {
  const { control, handleSubmit, reset, watch } = useForm<ChangePasswordForm>({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const newPasswordValue = watch("newPassword");

  const submit = (data: ChangePasswordForm) => {
    onChangePassword && onChangePassword(data.oldPassword, data.newPassword);
    onClose();
    reset();
  };

  return (
    <Modal title="修改密码" open={open} onClose={onClose}>
      <form onSubmit={handleSubmit(submit)}>
        <Stack spacing={2}>
          <Controller
            name="oldPassword"
            control={control}
            rules={{ required: "请输入旧密码" }}
            render={({ field, fieldState }) => (
              <FormControl fullWidth size="small" error={!!fieldState.error}>
                <FormLabel>旧密码</FormLabel>
                <OutlinedInput {...field} type="password" />
                {fieldState.error && (
                  <FormHelperText>{fieldState.error.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />

          <Controller
            name="newPassword"
            control={control}
            rules={{
              required: "请输入新密码",
              pattern: {
                value: passwordPattern,
                message: "由任意6-12位数字、字母、下划线组成",
              },
            }}
            render={({ field, fieldState }) => (
              <FormControl fullWidth size="small" error={!!fieldState.error}>
                <FormLabel>新密码</FormLabel>
                <OutlinedInput {...field} type="password" />
                {fieldState.error && (
                  <FormHelperText>{fieldState.error.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />

          <Controller
            name="confirmPassword"
            control={control}
            rules={{
              required: "请再次输入新密码",
              validate: (val) =>
                val === newPasswordValue || "两次密码输入不一致",
            }}
            render={({ field, fieldState }) => (
              <FormControl fullWidth size="small" error={!!fieldState.error}>
                <FormLabel>密码二次确认</FormLabel>
                <OutlinedInput {...field} type="password" />
                {fieldState.error && (
                  <FormHelperText>{fieldState.error.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />
        </Stack>
      </form>
    </Modal>
  );
};

export default ChangePasswordModal;
