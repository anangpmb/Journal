import PermissionModal from "@/app/modal/permission_modal";
import BackButton from "@/utils/components/back_button";
import CirclePrimaryButton from "@/utils/components/circle_primary_button";
import PrimaryField from "@/utils/components/primary_field";
import { Images } from "@/utils/constants/image";
import { appStyle } from "@/utils/theme/app_theme";
import { Stagger } from "@animatereactnative/stagger";
import { CameraType } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SetupAccount() {
    const [facing, setFacing] = useState<CameraType>('back');
    const [image, setImage] = useState<string | undefined>();
    const router = useRouter()

    const pickImage = async () => {
        // No permissions request is necessary for launching the image library on modern SDKs,
        // but it's good practice to handle the response.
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
        // Explicitly ask for camera permissions
        const { status } = await ImagePicker.requestCameraPermissionsAsync();

        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'We need camera access to make this work!');
            return;
        }

        let result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1 ,1],
            quality: 0.8,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const [modalPermission, setModalPermission] = useState(false)

    return (
        <View
            style={appStyle.backgroundColored}>
            <SafeAreaView
                style={[appStyle.safeArea, { flex: 1 }]}>
                <BackButton
                />
                <View style={{ flex: 1 }}>
                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}
                        style={{ paddingHorizontal: 24 }}>
                        <Text style={appStyle.titlePage}>Setup your
                            Account</Text>
                        <Text style={appStyle.subtitlePage}>Lorem ipsum dolor sit amet, consectetur adipisicing
                            elit, sed do eiusmod tempor incididunt.</Text>
                    </Stagger>
                    <Stagger
                        initialEnteringDelay={800}
                        stagger={500}
                        duration={500}
                        style={{
                            paddingHorizontal: 24,
                            flex: 1
                        }}>


                        <View style={style.containerContent}>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={pickImage}>
                                <View style={style.containerPhoto}>
                                    { image == undefined && <Image source={Images.ImgProfileEmpty} style={style.image} />}
                                    {image && <Image source={{uri : image }} style={style.image} />}
                                </View>
                            </TouchableOpacity>
                            <PrimaryField
                                label="Username" />
                        </View>

                    </Stagger>

                    <Modal visible={modalPermission}
                        style={[appStyle.backgroundColored, {}]}>
                        <PermissionModal
                            title="We need your permission to show the camera"
                            description="Please granted permission to use camera"
                            onClick={() => {
                                setModalPermission(false)
                            }} />
                    </Modal>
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
                        router.push('/auth/setup_account/favorite_article')
                    }}
                />
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    containerPhoto: {
        borderRadius: 42,
    },
    containerContent: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        position: 'relative',
        top: -30
    },
    image: {
        width: 120,
        height: 120,
        resizeMode: 'cover',
        borderRadius : 42
    }
})