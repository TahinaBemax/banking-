import Button from "@/src/components/common/Button";
import FormContainer from "@/src/components/common/form/FormContainer";
import { FormField } from "@/src/components/common/form/FormField";
import { FormLabel } from "@/src/components/common/form/FormLabel";
import FormSelect from "@/src/components/common/form/FormSelect";
import Header from "@/src/components/common/Header";
import { TransfertType } from "@/src/types/global-type";
import { FontAwesome } from "@expo/vector-icons";
import { useForm } from "react-hook-form";
import { View, Text } from "react-native";

export default function TransfertScreen(){
    const {control, handleSubmit} = useForm<TransfertType>();

    function onSubmit(data: TransfertType) {
        console.log(data);
        alert("Send Successfully")
    }
    return (
        <View className="flex-1">
            <Header />

            {/* icon */}
            <View className="flex-row h-1/4 bg-white m-4 rounded-lg justify-center items-center gap-4">
                <FontAwesome name="credit-card" size={50} color={"cyan"}/>
                <FontAwesome name="exchange" size={50} color={"cyan"}/>
                <FontAwesome name="credit-card" size={50} color={"cyan"}/>
            </View>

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

                <View className="flex-row items-center justify-center gap-4">
                    <View>
                        <FormLabel>Amount</FormLabel> 
                        <FormSelect 
                            rules={{ required: "Devise is required" }}
                            control={control}
                            name="devise"
                            containerClassName="w-[5rem]"
                            options={[
                                {label: "$", value: "$"},
                                {label: "£", value: "£"}
                            ]}
                        />
                    </View>
                    <FormField 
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
                    <Button className={"bg-gray-200 flex-1 border-primary"} textClassName="text-primary">Cancel</Button>
                </View>
            </FormContainer>
        </View>
    );
}