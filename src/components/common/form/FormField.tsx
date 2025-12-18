import { Controller, FieldValues } from "react-hook-form";
import { FormLabel } from "./FormLabel";
import { FormInput } from "./FormInput";
import { FormError } from "./FormError";
import { FormItem } from "./FormItem";
import { FormFieldTypeProps } from "@/src/types/global-type";

export function FormField<T extends FieldValues>({
  control,
  name,
  label,
  rules,
  isLabelUppercase = true,
  containerClassName,
  ...inputProps
}: FormFieldTypeProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => (
        <FormItem className={` ${containerClassName || ""}`}>
          {label && <FormLabel isUppercase={isLabelUppercase}>{label}</FormLabel>}

          <FormInput
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={!!fieldState.error}
            {...inputProps}
          />

          <FormError message={fieldState.error?.message} />
        </FormItem>
      )}
    />
  );
}
