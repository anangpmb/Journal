import BackButton from "@/utils/components/back_button";
import CirclePrimaryButton from "@/utils/components/circle_primary_button";
import PrimaryField from "@/utils/components/primary_field";
import { Images } from "@/utils/constants/image";
import { validatePhone } from "@/utils/helper/regex";
import { appStyle } from "@/utils/theme/app_theme";
import { Stagger } from "@animatereactnative/stagger";
import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateAccountWithPhoto() {
    const [isCheckedTermCondition, setIsCheckedTermCondition] = useState(false);
    const router = useRouter();
    const { accountType, photoProfile, fullName, phoneNumber } = useLocalSearchParams();
    const [phone, setPhone] = useState(phoneNumber as string);
    const [image, setImage] = useState<string | undefined>(photoProfile as string);

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: 'images',
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const takePhoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();

        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'We need camera access to make this work!');
            return;
        }

        let result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    return <View style={[appStyle.backgroundColored]}>
        <SafeAreaView edges={['top', 'left', "right"]} style={[appStyle.safeArea, { flex: 1 }]}>
            <BackButton />
            <ScrollView>
                <View style={{ marginHorizontal: 16 }}>

                    <Stagger initialEnteringDelay={800} stagger={500} duration={500}>
                        <Text style={appStyle.titlePage}>Register by {"\n"}
                            Social Account</Text>
                        <Text style={appStyle.subtitlePage}>you are registering your account using {accountType}. Fill the remaining empty form below.</Text>
                    </Stagger>

                    <View style={{ padding: 24 }}>
                        <TouchableOpacity activeOpacity={0.8} onPress={pickImage}>
                            <View style={style.containerPhoto}>
                                {image == undefined && <Image source={Images.ImgProfileEmpty} style={style.image} />}
                                {image && <Image source={{ uri: image }} style={style.image} />}
                            </View>
                        </TouchableOpacity>
                    </View>

                    <Stagger initialEnteringDelay={1000} stagger={200} duration={500}>
                        <PrimaryField label={"Username"} />
                        <PrimaryField label={"Full Name"}
                            defaultValue={fullName as string} />
                        <PrimaryField label={"Phone Number"}
                            inputMode="tel"
                            error={phone.length > 0 && !validatePhone(phone) ? "Phone is not valid" : ""}
                            maxLength={15}
                            defaultValue={phoneNumber as string}
                            onChangeText={setPhone} />
                    </Stagger>

                </View>
            </ScrollView>


            <View style={appStyle.containerBottomAuth}>
                <View/>
                <CirclePrimaryButton icon={Images.IconArrowRight} onPress={() => { router.push('/auth/verification') }} />
            </View>

        </SafeAreaView>
    </View>
}

const style = StyleSheet.create({
    containerPhoto: {
        borderRadius: 42,
        padding: 8,
        alignItems: 'center'
    },
    image: {
        width: 120,
        height: 120,
        resizeMode: 'cover',
        borderRadius: 42
    }
})