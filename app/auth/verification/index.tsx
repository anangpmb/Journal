import BackButton from "@/utils/components/back_button";
import CirclePrimaryButton from "@/utils/components/circle_primary_button";
import SecondaryButton from "@/utils/components/secondary_button";
import { Images } from "@/utils/constants/image";
import { appStyle } from "@/utils/theme/app_theme";
import { Stagger } from "@animatereactnative/stagger";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AccountType, OtpType } from "./otp_verification";

enum SelectedButton {
    DEFAULT = -1,
    EMAIL = 0,
    PHONE = 1
}

export default function Verification() {

    const [isSelectedButton, setSelectedButton] = useState(SelectedButton.DEFAULT)
    const router = useRouter()

    return (
        <View
            style={[appStyle.backgroundColored]}>

            <SafeAreaView
                style={[appStyle.safeArea]}
                edges={['top', 'left', "right"]}>
                <BackButton />

                <View>
                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}
                        style={{ paddingHorizontal: 24 }}>
                        <Text style={appStyle.titlePage}>Verify your identity</Text>
                        <Text style={appStyle.subtitlePage}>Please select your contact details and we will send
                            a verification code to verify your identity.</Text>
                    </Stagger>

                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}
                        style={{ marginTop: 32 }}
                    >

                        <SecondaryButton icon={Images.IconEmailColored}
                            title="Verify using Email"
                            isSelected={isSelectedButton === SelectedButton.EMAIL}
                            onPress={() => {
                                setSelectedButton(SelectedButton.EMAIL)
                            }} />


                        <SecondaryButton icon={Images.IconPhoneColored}
                            title="Verify using Phone Number"
                            isSelected={isSelectedButton === SelectedButton.PHONE}
                            onPress={() => {
                                setSelectedButton(SelectedButton.PHONE)
                            }} />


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
                        if (isSelectedButton === SelectedButton.DEFAULT) {
                            console.log("pilih id untuk verifikasi")
                        } else {
                            console.log("verifikasi dengan " + isSelectedButton)
                            router.push({
                                pathname: '/auth/verification/otp_verification',
                                params: {
                                    otpType: OtpType.REGISTER,
                                    accountType: isSelectedButton === SelectedButton.EMAIL ? AccountType.EMAIL : AccountType.PHONE
                                }
                            })
                        }

                    }}
                />
            </View>
        </View>
    )
}