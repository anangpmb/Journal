import PrimaryButton from "@/utils/components/primary_button";
import { Colors } from "@/utils/constants/colors";
import { Images } from "@/utils/constants/image";
import { appStyle } from "@/utils/theme/app_theme";
import { useRouter } from "expo-router";
import { Image, Platform, StyleSheet, Text, View } from "react-native";

export default function ResetPasswordSuccess() {
    const iOSVersion = parseInt(String(Platform.Version), 10);
    const SUPPORTS_LIQUID_GLASS = iOSVersion >= 26;
    const backgroundColor = (Platform.OS === 'ios' && SUPPORTS_LIQUID_GLASS) ? 'transparent' : Colors.backgroundDark
    const router = useRouter();

    return (
        <View style={style.containerModal}>
            <View style={[style.backgroundContainer, { backgroundColor: backgroundColor }]}>
                <View style={style.containerIconProfile}>
                    <Image source={Images.IconShield} />
                </View>

                <Text style={[appStyle.titlePage]}>Password Changed</Text>
                <Text style={[appStyle.subtitlePage]}>Your password has been successfully reset.</Text>

                <View style={style.containerBottom}>

                    <PrimaryButton title="Browse Home" onPress={() => {
                        router.dismiss()
                    }} />

                </View>
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    containerModal: {
        justifyContent: 'center',
        alignItems: 'center',
    },

    backgroundContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
        padding: 32
    },
    containerIconProfile: {
        width: 61,
        height: 61,
        borderRadius: '50%',
        backgroundColor: Colors.tint,
        justifyContent: 'center',
        alignItems: 'center'
    },
    containerBottom: {
        flexDirection: 'row',
        marginTop: 16,
        justifyContent: 'center',
        alignItems: 'center'
    },
    containerClose: {
        borderRadius: 15,
        borderColor: Colors.outline,
        borderWidth: 2,
        width: 45,
        height: 45,
        justifyContent: 'center',
        alignItems: 'center'
    }
})