import React from "react";
import Modal from "@/components/modal";
import { Stack, OutlinedInput, FormControl, FormLabel } from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import Select from "@/components/select";

type PlatformFormValues = {
  platformName: string;
  projectName: string;
  city: string;
  address: string;
};

type PlatformModalProps = {
  open: boolean;
  onClose: () => void;
  defaultValues?: Partial<PlatformFormValues>;
  onSave?: (values: PlatformFormValues) => void;
};

const cityOptions = [
  { value: "海南省海口市", label: "海南省海口市" },
  { value: "北京市", label: "北京市" },
  { value: "上海市", label: "上海市" },
  { value: "广州市", label: "广州市" },
];

const PlatformModal: React.FC<PlatformModalProps | any> = ({
  open,
  onClose,
  defaultValues = {},
  onSave,
}) => {
  const { control, handleSubmit, reset } = useForm<PlatformFormValues>({
    defaultValues: {
      platformName: defaultValues.platformName || "",
      projectName: defaultValues.projectName || "",
      city: defaultValues.city || cityOptions[0].value,
      address: defaultValues.address || "",
    },
  });

  const submit = (data: PlatformFormValues) => {
    onSave && onSave(data);
    onClose();
    reset();
  };

  return (
    <Modal title="平台信息" open={open} onClose={onClose}>
      <form onSubmit={handleSubmit(submit)}>
        <Stack spacing={2}>
          <FormControl fullWidth>
            <FormLabel>平台名称</FormLabel>
            <Controller
              name="platformName"
              control={control}
              render={({ field }) => (
                <OutlinedInput {...field} fullWidth size="small" />
              )}
            />
          </FormControl>

          <FormControl fullWidth>
            <FormLabel>项目名称</FormLabel>
            <Controller
              name="projectName"
              control={control}
              render={({ field }) => (
                <OutlinedInput {...field} fullWidth size="small" />
              )}
            />
          </FormControl>

          <FormControl fullWidth>
            <FormLabel>城市</FormLabel>
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  options={cityOptions}
                  placeholder="请选择城市"
                />
              )}
            />
          </FormControl>

          <FormControl fullWidth>
            <FormLabel>地址</FormLabel>
            <Controller
              name="address"
              control={control}
              render={({ field }) => (
                <OutlinedInput {...field} fullWidth size="small" />
              )}
            />
          </FormControl>
        </Stack>
      </form>
    </Modal>
  );
};

export default PlatformModal;
