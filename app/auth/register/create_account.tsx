import BackButton from "@/utils/components/back_button";
import CirclePrimaryButton from "@/utils/components/circle_primary_button";
import IconButton from "@/utils/components/icon_button";
import PrimaryCheckbox from "@/utils/components/primary_checkbox";
import PrimaryField from "@/utils/components/primary_field";
import { Colors } from "@/utils/constants/colors";
import { Images } from "@/utils/constants/image";
import { passwordCheck, validateEmail, validatePhone } from "@/utils/helper/regex";
import { appStyle } from "@/utils/theme/app_theme";
import { Stagger } from "@animatereactnative/stagger";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function CreateAccount() {

    const [isCheckedTermCondition, setIsCheckedTermCondition] = useState(false);
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("")

    return <View
        style={[appStyle.backgroundColored]}>
        <SafeAreaView
            edges={['top', 'left', "right"]}
            style={[appStyle.safeArea, {
                flex: 1,
            }]}>

            <BackButton />
            <ScrollView>
                <View>

                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}>
                        <Text style={appStyle.titlePage}>Create an Account</Text>
                        <Text style={appStyle.subtitlePage}>Fill your information below or register
                            with your social account.</Text>
                    </Stagger>
                    <Stagger
                        initialEnteringDelay={1000}
                        stagger={200}
                        duration={500}
                        style={{
                            marginTop: 24,
                            paddingHorizontal: 8
                        }}>
                        <PrimaryField label={"Full name"} />
                        <PrimaryField label={"Phone Number"}
                            inputMode="tel"
                            error={phone.length > 0 && !validatePhone(phone) ? "Phone is not valid" : ""}
                            maxLength={15}
                            onChangeText={setPhone} />
                        <PrimaryField label={"Email"}
                            onChangeText={setEmail}
                            error={(email.length > 0 && !validateEmail(email)) ? "Email is not valid" : ""}
                            inputMode="email" />
                        <PrimaryField label={"Password"}
                            secureTextEntry={true}
                            error={password.length === 0 ? "" : passwordCheck(password)}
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

                        <PrimaryCheckbox
                            label="I agree with the"
                            value={isCheckedTermCondition}
                            onValueChange={setIsCheckedTermCondition}
                            childElement={
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={() => router.push('/auth/register/term_service')}>
                                    <Text style={[appStyle.subtitlePage, {
                                        color: 'white',
                                        fontWeight: '600',
                                        marginHorizontal: 8
                                    }]}>Term of Services</Text>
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
                            <TouchableOpacity
                                activeOpacity={.8}
                                onPress={() => {
                                    router.navigate('/auth/register/modal_guest')
                                }}>
                                <Text style={[appStyle.subtitlePage, style.caption, { paddingVertical: 8 }]}>or as guest</Text>
                            </TouchableOpacity>
                            <View style={appStyle.line} />
                        </View>

                        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                            <IconButton
                                icon={Images.IconApple} onPress={() => {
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
                            <IconButton
                                icon={Images.IconGoogle} onPress={() => {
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
                            <IconButton
                                icon={Images.IconFacebook} onPress={() => {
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
                    </Stagger>

                </View>
            </ScrollView>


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
                    onPress={() => {
                        router.push('/auth/verification')
                    }}
                />
            </View>

        </SafeAreaView>
    </View>
}

const style = StyleSheet.create({
    caption: {
        fontSize: 12,
    }
})