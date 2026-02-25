import BackButton from "@/utils/components/back_button";
import CirclePrimaryButton from "@/utils/components/circle_primary_button";
import OtpField from "@/utils/components/otp_field";
import { Images } from "@/utils/constants/image";
import { appStyle } from "@/utils/theme/app_theme";
import { Stagger } from "@animatereactnative/stagger";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export enum OtpType {
    REGISTER = "register",
    FORGOT_PASSWORD = "forgot_password"
}

export enum AccountType {
    EMAIL = "email",
    PHONE = "phone"
}

export default function OtpVerification() {
    const router = useRouter()
    const { otpType, accountType, contactDetail } = useLocalSearchParams();
    const otpTypeValue = otpType as OtpType || OtpType.REGISTER
    const accountTypeValue = accountType as AccountType || AccountType.EMAIL
    return (
        <View
            style={[appStyle.backgroundColored]}>
            <SafeAreaView
                style={[appStyle.safeArea]}>
                <BackButton
                />
                <View>

                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}
                        style={{ paddingHorizontal: 24 }}>
                        <Text style={appStyle.titlePage}>Verify your identity</Text>
                        <Text style={appStyle.subtitlePage}>we have sent a verification code to your {accountTypeValue === AccountType.EMAIL ? "email" : "phone number"} for {otpTypeValue === OtpType.FORGOT_PASSWORD ? "resetting your password" : "creating your account"}.
                            {'\n (' + contactDetail + ')'}
                        </Text>
                    </Stagger>

                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}
                        style={{ paddingHorizontal: 24, marginTop: 64 }}>

                        <View style={{}}>
                            <OtpField onCompleteOtp={() => {

                            }} />
                        </View>



                    </Stagger>
                </View>

            </SafeAreaView>


            <View style={[appStyle.containerBottomAuth,
            {
                justifyContent: 'flex-end'
            }
            ]}>

                <CirclePrimaryButton
                    icon={Images.IconArrowRight}
                    onPress={() => {
                        if (otpTypeValue === OtpType.FORGOT_PASSWORD) {
                            router.push('/auth/forgot_password')
                        } else {
                            router.push('/auth/setup_account')
                        }

                    }}
                />
            </View>
        </View>
    )
}