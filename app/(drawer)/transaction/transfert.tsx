import Button from "@/src/components/common/Button";
import ExchangeIcon from "@/src/components/common/exchange-icon";
import FormContainer from "@/src/components/common/form/FormContainer";
import { FormField } from "@/src/components/common/form/FormField";
import { FormLabel } from "@/src/components/common/form/FormLabel";
import FormSelect from "@/src/components/common/form/FormSelect";
import Header from "@/src/components/common/Header";
import { TransfertType } from "@/src/types/global-type";
import { useFocusEffect, useNavigation } from "expo-router";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";

export default function TransfertScreen(){
    const {control, handleSubmit, reset} = useForm<TransfertType>();
    const navigation = useNavigation();
    useFocusEffect(
        useCallback(() => {
            reset();
        }, [reset])
    );

    async function handleCancel(){
        reset();
        navigation.goBack();
    }
    function onSubmit(data: TransfertType) {
        console.log(data);
        reset();
        alert("Send Successfully")
    }

    return (
        <View className="flex-1">
            <Header />

            {/* icon */}
            <ExchangeIcon containerClassName="h-1/4 bg-white m-4 rounded-lg" />

            {/* Form */}
            <FormContainer className="m-4">
                <FormField 
                    control={control} 
                    name="from_bank_account" 
                    label="From Bank Account"
                    placeholder="00 123 456"
                    keyboardType="decimal-pad"
                    rules={{required: "Sender bank account is required"}}
                    />

                <View className="flex-row ">
                    {/* <FormLabel>To Bank Account</FormLabel> */}
                    <FormSelect
                        rules={{required: "Receiver bank account is required"}}
                        control={control}
                        name="to_bank_account"
                        label="To Bank Account"
                        options={[
                            {label: "Select", value: ""},
                            {label: "B.N.I", value: 1},
                            {label: "BOA", value: 2}
                        ]}
                    />

                </View>

                <View className="flex-row items-end justify-center gap-2">
                    <View>
                        <FormLabel>Amount</FormLabel> 
                        <FormSelect 
                            rules={{ required: "Devise is required" }}
                            control={control}
                            name="devise"
                            containerClassName="w-[120px]"
                            options={[
                                {label: "Choose...", value: ""},
                                {label: "$", value: "$"},
                                {label: "£", value: "£"}
                            ]}
                        />
                    </View>
                    <FormField
                        style={{height: 55}} 
                        rules={{ required: "Amour is required", numeric: "Amour is required" }}
                        control={control}
                        name="amount"
                        containerClassName="flex-1"
                        placeholder="2,195.00"
                        keyboardType="decimal-pad"
                    />
                </View>

                <FormField
                    control={control}
                    name="Messages"
                    label="Messages"
                />

                <View className="center flex-row gap-4">
                    <Button className={"bg-primary text-white flex-1"} onPress={handleSubmit(onSubmit)}>Send</Button>
                    <Text>Or</Text>
                    <Button className={"bg-gray-200 flex-1 border-primary"} onPress={handleCancel} textClassName="text-primary">Cancel</Button>
                </View>
            </FormContainer>
        </View>
    );
}