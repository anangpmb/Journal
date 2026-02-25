import PrimaryButton from "@/utils/components/primary_button";
import { Colors } from "@/utils/constants/colors";
import { Images } from "@/utils/constants/image";
import { appStyle } from "@/utils/theme/app_theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function LoginAsGuest() {
    const iOSVersion = parseInt(String(Platform.Version), 10);
    const SUPPORTS_LIQUID_GLASS = iOSVersion >= 26;
    const backgroundColor = (Platform.OS === 'ios' && SUPPORTS_LIQUID_GLASS) ? 'transparent' : Colors.backgroundDark
    const router = useRouter();

    return (
        <View style={style.containerModal}>
            <View style={[style.backgroundContainer, { backgroundColor: backgroundColor }]}>
                <View style={style.containerIconProfile}>
                    <Image source={Images.IconProfileOutline} />
                </View>

                <Text style={[appStyle.titlePage]}>Sign in as Guest</Text>
                <Text style={[appStyle.subtitlePage]}>You can still explore the app and create account later,
                    but you will get default features of this app.</Text>

                <View style={style.containerBottom}>
                    <TouchableOpacity
                        activeOpacity={.8}
                        onPress={() => {
                            router.back()
                        }}>
                        <View style={style.containerClose}>
                            <Ionicons name="close" color={Colors.outline} size={24} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={.8}
                        onPress={() => {
                            // todo go home
                        }}>
                        <PrimaryButton title="Browse Home" />
                    </TouchableOpacity>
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