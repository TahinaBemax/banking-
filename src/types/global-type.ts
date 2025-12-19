import { ReactNode } from "react";
import { FieldValues } from "react-hook-form";
import { PressableProps, TextInputProps } from "react-native";

export type FormSelectTypeProps = {
  control: any;
  name: string;
  label?: string;
  rules?: any;
  isLabelUppercase?: boolean;
  containerClassName?: string;
  options: any;
};

export type FormFieldTypeProps<T extends FieldValues> = {
  control: any;
  name: string;
  label?: string;
  rules?: any;
  isLabelUppercase?: boolean;
  containerClassName?: string;
} & TextInputProps;

export type PressableButtonTypeProps<T extends FieldValues> = {
  children: ReactNode;
  pressableClassName?: string; 
  textClassName?: string;
} & PressableProps;


export type TransfertType = {
  from_bank_account: string;
  to_bank_account: string;
  amount: number;
  messages?: string;
}

export type ExchangeType = {
  amount: number;
  origin_devise: string;
  target_devise: string;
  resultat: number;
}