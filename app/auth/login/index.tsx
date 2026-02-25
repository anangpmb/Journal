import BackButton from "@/utils/components/back_button";
import CirclePrimaryButton from "@/utils/components/circle_primary_button";
import IconButton from "@/utils/components/icon_button";
import PrimaryField from "@/utils/components/primary_field";
import { Colors } from "@/utils/constants/colors";
import { Images } from "@/utils/constants/image";
import { validateEmail } from "@/utils/helper/regex";
import { appStyle } from "@/utils/theme/app_theme";
import { Stagger } from "@animatereactnative/stagger";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    return (
        <View style={appStyle.backgroundColored}>
            <SafeAreaView
                edges={['top', 'left', 'right']}
                style={[appStyle.safeArea, {flex : 1}]}>
                <BackButton></BackButton>

                <View>
                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}>
                        <Text style={appStyle.titlePage}>Sign In</Text>
                        <Text style={appStyle.subtitlePage}>Hi! Welcome back, you’ve been missed.</Text>
                    </Stagger>
                    <Stagger
                        initialEnteringDelay={1000}
                        stagger={200}
                        duration={500}
                        style={{
                            marginTop: 24,
                            paddingHorizontal: 8
                        }}>
                        <PrimaryField label={"Email"}
                            onChangeText={setEmail}
                            error={(email.length > 0 && !validateEmail(email)) ? "Email is not valid" : ""}
                            inputMode="email" />
                        <PrimaryField label={"Password"}
                            secureTextEntry={true}
                            onChangeText={setPassword}
                            rightElement={
                                <TouchableOpacity
                                    onPress={() => router.push('/auth/forgot_password/forgot_method')}>
                                    <Text style={[appStyle.subtitlePage, {
                                        color: Colors.primary,
                                        fontSize: 14,
                                        fontWeight: '700'
                                    }]}>Forgot?</Text>
                                </TouchableOpacity>
                            }
                        />
                    </Stagger>

                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}>
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginVertical: 8,
                        }}>
                            <View style={appStyle.line} />
                            <Text style={[appStyle.subtitlePage, style.caption]}>or sign in with</Text>
                            <View style={appStyle.line} />
                        </View>

                        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                            <IconButton
                                icon={Images.IconApple} onPress={() => {
                                    console.log("register using apple")
                                }} />
                            <IconButton
                                icon={Images.IconGoogle} onPress={() => {

                                }} />
                            <IconButton
                                icon={Images.IconFacebook} onPress={() => {

                                }} />
                        </View>
                    </Stagger>
                </View>

                <View style={appStyle.containerBottomAuth}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => { router.back() }}>
                        <Text style={[appStyle.subtitlePage, {
                            fontSize: 14
                        }]}>Sign Up</Text>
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
    }
})