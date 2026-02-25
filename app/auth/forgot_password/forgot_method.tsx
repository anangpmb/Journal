import BackButton from "@/utils/components/back_button";
import CirclePrimaryButton from "@/utils/components/circle_primary_button";
import PrimaryField from "@/utils/components/primary_field";
import { Images } from "@/utils/constants/image";
import { validateEmail, validatePhone } from "@/utils/helper/regex";
import { appStyle } from "@/utils/theme/app_theme";
import { Stagger } from "@animatereactnative/stagger";
import { router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AccountType, OtpType } from "../verification/otp_verification";

export default function ForgotMethod() {

    const [email, setEmail] = useState("");
    const [isValid, setIsValid] = useState(true)

    return (
        <View style={appStyle.backgroundColored}>
            <SafeAreaView style={[appStyle.safeArea, { flex: 1 }]}>
                <BackButton />
                <View>
                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}
                        style={{ paddingHorizontal: 24 }}>
                        <Text style={appStyle.titlePage}>Forgot Password</Text>
                        <Text style={appStyle.subtitlePage}>Please input your contact details and we will send
                            a verification code to reset your password.</Text>
                    </Stagger>

                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}
                        style={{ marginTop: 32, marginHorizontal: 16 }}
                    >

                        <PrimaryField label={"Email / Phone Number"}
                            onChangeText={setEmail}
                            error={(!isValid) ? "Email / Phone number is not valid" : ""}
                        />

                    </Stagger>
                </View>

                <View style={appStyle.containerBottomAuth}>
                    <View style={{ flex: 1 }}></View>
                    <CirclePrimaryButton
                        icon={Images.IconArrowRight}
                        onPress={() => {
                            if (email.length === 0) {
                                setIsValid(false)
                            }else{
                                if (email.includes("@") && validateEmail(email)) {
                                    // Simple email validation
                                    router.push({
                                        pathname: '/auth/verification/otp_verification',
                                        params: {
                                            otpType: OtpType.FORGOT_PASSWORD,
                                            accountType: AccountType.EMAIL,
                                            contactDetail : email
                                        }
                                    })
                                } else if (validatePhone(email)) {
                                    // Simple phone number validation (digits only, length between 7 and 15)
                                    router.push({
                                        pathname: '/auth/verification/otp_verification',
                                        params: {
                                            otpType: OtpType.FORGOT_PASSWORD,
                                            accountType: AccountType.PHONE,
                                            contactDetail : email
                                        }
                                    })
                                }else{
                                    setIsValid(false)
                                }
                            }
                        }}
                    />
                </View>
            </SafeAreaView>
        </View>
    );
}