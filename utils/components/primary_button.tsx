import { LinearGradient } from "expo-linear-gradient";
import { GestureResponderEvent, StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import { Colors } from "../constants/colors";
import { appStyle } from "../theme/app_theme";

interface PrimaryButtonProps {
    icon?: string | undefined;
    title: string;
    containerStyle?: StyleProp<ViewStyle>;
    onPress?: (event: GestureResponderEvent) => void;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
    icon,
    title,
    containerStyle,
    onPress
}) => {
    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            style={[containerStyle, style.touchableContainer]}>
            <LinearGradient style={style.container}
                start={
                    { x: 1, y: 0 }
                }
                end={
                    {x : 0, y: 1}
                }
                colors={[Colors.primary, Colors.primaryDark]}>
                <Text style={[appStyle.titlePage, style.title]}>{title}</Text>
            </LinearGradient>
        </TouchableOpacity>
    )
}

const style = StyleSheet.create({
    touchableContainer: {
        marginHorizontal: 16,
    },
    container: {
        alignItems: 'center',
        borderRadius: 16, // Fully rounded corners
        paddingHorizontal: 32,
        paddingVertical: 14,
        width: '100%',
    },
    icon: {
        marginLeft: 8,
        marginRight: 12,
    },
    title: {
        color: Colors.textOnBackground, // White text for input
        fontSize: 16,
        textAlign: 'center',
        fontWeight: '600',
        paddingHorizontal: 16,
        paddingVertical: 0,
        includeFontPadding: false,
    },
})

export default PrimaryButton