import CirclePrimaryButton from "@/utils/components/circle_primary_button";
import SecondaryButton from "@/utils/components/secondary_button";
import { Images } from "@/utils/constants/image";
import { appStyle } from "@/utils/theme/app_theme";
import { Stagger } from '@animatereactnative/stagger';
import { useRouter } from "expo-router";
import { useState } from "react";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Register() {

    const router = useRouter()

    const [email, setEmail] = useState();
    return (
        <View style={appStyle.backgroundColored}>
            <SafeAreaView style={[appStyle.safeArea, { flex: 1 }]} >
                <Stagger initialEnteringDelay={800}
                    stagger={100}
                    duration={300}>
                    <Text style={appStyle.titlePage}>Let’s get started</Text>
                    <Text style={appStyle.subtitlePage}>Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit, sed do eiusmod tempor incididunt.</Text>

                    <View style={{
                        marginTop: 16
                    }}>
                        <SecondaryButton
                            title="Register using email"
                            icon={Images.IconEmailColored}
                            onPress={() => {
                                router.push("/auth/register/create_account")
                            }} />

                        {Platform.OS === "ios" &&

                            <SecondaryButton
                                title="Register using Apple ID"
                                icon={Images.IconApple}
                                onPress={() => {
                                    router.push({
                                        pathname: '/auth/register/social_account',
                                        params: {
                                            photoProfile: "https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=contain,format=auto,quality=85,width=1200,height=675/catalog/music/ca20398ec10f8ab5917ce45e743d4ecb.jpeg",
                                            accountType: "Apple ID",
                                            fullName: "John Doe",
                                            phoneNumber: "081234567890"
                                        }
                                    })
                                }} />

                        }
                        <SecondaryButton
                            title="Register using Google"
                            icon={Images.IconGoogle}
                            onPress={() => {
                                router.push({
                                    pathname: '/auth/register/social_account',
                                    params: {
                                        photoProfile: "https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=contain,format=auto,quality=85,width=1200,height=675/catalog/music/ca20398ec10f8ab5917ce45e743d4ecb.jpeg",
                                        accountType: "Google",
                                        fullName: "John Doe",
                                        phoneNumber: "081234567890"
                                    }
                                })
                            }} />
                        <SecondaryButton
                            title="Register using Facebook"
                            icon={Images.IconFacebook}
                            onPress={() => {
                                router.push({
                                    pathname: '/auth/register/social_account',
                                    params: {
                                        photoProfile: "https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=contain,format=auto,quality=85,width=1200,height=675/catalog/music/ca20398ec10f8ab5917ce45e743d4ecb.jpeg",
                                        accountType: "Facebook",
                                        fullName: "John Doe",
                                        phoneNumber: "081234567890"
                                    }
                                })
                            }} />
                    </View>
                    <View style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginVertical: 8,
                    }}>
                        <View style={appStyle.line} />
                        <TouchableOpacity
                            activeOpacity={.8}
                            onPress={() => {
                                router.navigate('/auth/register/modal_guest')
                            }}>
                            <Text style={[appStyle.subtitlePage, style.caption, { paddingVertical: 8 }]}>or as guest</Text>
                        </TouchableOpacity>
                        <View style={appStyle.line} />
                    </View>

                    <SecondaryButton
                        title="Sign in as guest"
                        icon={Images.IconProfileEmpty}
                        onPress={() => {

                        }} />

                </Stagger>
                <View style={appStyle.containerBottomAuth}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => { router.push("/auth/login") }}>
                        <Text style={[appStyle.subtitlePage, {
                            fontSize: 14
                        }]}>Sign In</Text>
                    </TouchableOpacity>
                    <CirclePrimaryButton
                        icon={Images.IconArrowRight}
                    />
                </View>
            </SafeAreaView>
        </View>
    )
}

const style = StyleSheet.create({
    caption: {
        fontSize: 12,
    },
    containerBottom: {
        flexDirection: 'row',
        position: 'absolute',
        width: '90%',
        bottom: 32,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'space-between'

    }
})