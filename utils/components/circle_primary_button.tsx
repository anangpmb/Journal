import { LinearGradient } from 'expo-linear-gradient';
import { GestureResponderEvent, Image, StyleProp, StyleSheet, TouchableOpacity, ViewStyle } from "react-native";
import { Colors } from "../constants/colors";

interface CirclePrimaryButtonProps {
    icon?: string | undefined;
    containerStyle?: StyleProp<ViewStyle>;
    onPress?: (event: GestureResponderEvent) => void;
}

const CirclePrimaryButton: React.FC<CirclePrimaryButtonProps> = ({
    icon,
    containerStyle,
    onPress
}) => {
    return <TouchableOpacity
        activeOpacity={0.7}
        style={containerStyle}
        onPress={onPress}>
        <LinearGradient
            colors={[Colors.primary, Colors.primaryDark]}
            style={style.linearGradient} >
            <Image
                source={icon}
                width={24} height={24}
                resizeMode="center"
            />
        </LinearGradient>
    </TouchableOpacity>
}

const style = StyleSheet.create({
    linearGradient: {
        borderRadius: '50%',
        height: 72,
        width: 72,
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
    }
})

export default CirclePrimaryButton