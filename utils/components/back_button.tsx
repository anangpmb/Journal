import { useRouter } from "expo-router";
import { Image, StyleProp, TouchableOpacity, ViewStyle } from "react-native";
import { Images } from "../constants/image";

interface BackButtonProps {
    style?: StyleProp<ViewStyle>;
}

const BackButton: React.FC<BackButtonProps> = ({
    style
}) => {

    const router = useRouter()

    return (
        <TouchableOpacity
            style={[{ margin: 8 }, style]}
            activeOpacity={0.8}
            onPress={router.back}>
            <Image source={Images.IconBack} />
        </TouchableOpacity>

    );
}

export default BackButton;