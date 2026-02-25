import BackButton from "@/utils/components/back_button"
import CirclePrimaryButton from "@/utils/components/circle_primary_button"
import PrimaryField from "@/utils/components/primary_field"
import { Images } from "@/utils/constants/image"
import { appStyle } from "@/utils/theme/app_theme"
import { Stagger } from "@animatereactnative/stagger"
import { useRouter } from "expo-router"
import { Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function ForgotPassword() {
    const router = useRouter()
    return (
        <View
            style={[appStyle.backgroundColored]}>

            <SafeAreaView
                style={[appStyle.safeArea, { flex: 1 }]}
                edges={['top', 'left', "right"]}>
                <BackButton />

                <View style={{marginHorizontal : 16}}>
                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}
                        style={{ paddingHorizontal: 24 }}>
                        <Text style={appStyle.titlePage}>Reset password?</Text>
                        <Text style={appStyle.subtitlePage}>At least 8 characters, with uppercase, 
lowercase and special character.</Text>
                    </Stagger>

                    <Stagger
                        initialEnteringDelay={1300}
                        stagger={500}
                        duration={500}
                        style={{ marginTop: 32 }}
                    >

                        <PrimaryField label={"New Password"} secureTextEntry />
                        <PrimaryField label={"Confirm New Password"} secureTextEntry />

                    </Stagger>
                </View>

            </SafeAreaView>

            <View style={appStyle.containerBottomAuth}>
                <View style={{ flex: 1 }}></View>
                <CirclePrimaryButton
                    icon={Images.IconArrowRight}
                    onPress={() => {
                        router.navigate('/auth/forgot_password/reset_password_success_modal')
                    }} />
            </View>

        </View>
    )
}