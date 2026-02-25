import { GestureResponderEvent, Image, StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { Colors } from "../constants/colors";
import { appStyle } from "../theme/app_theme";

interface SecondaryButtonProps {
    icon?: string | undefined;
    title: string;
    isSelected?: boolean,
    containerStyle?: StyleProp<ViewStyle>;
    onPress?: (event: GestureResponderEvent) => void;
}

const SecondaryButton: React.FC<SecondaryButtonProps> = ({
    icon,
    title,
    isSelected,
    containerStyle,
    onPress
}) => {
    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            style={style.touchableContainer}>
            <View style={[
                style.container,
                {
                    backgroundColor: isSelected ? 
                    Colors.bgButtonSecondaryActive : 
                    `${Colors.surfaceDark}1A`,
                    borderWidth : isSelected ? 2 : 0,
                    borderColor : Colors.outlinePrimary
                }]}>

                <Image
                    source={icon}
                    size={24}
                    style={style.icon}
                />

                <Text style={[appStyle.titlePage, style.title]}>{title}</Text>

            </View>
        </TouchableOpacity>
    )
}

const style = StyleSheet.create({
    touchableContainer: {
        margin: 8,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: `${Colors.surfaceDark}1A`,
        borderRadius: 23, // Fully rounded corners
        minHeight: 60,
        paddingHorizontal: 16,
        paddingVertical: 14,
        width: '100%',
    },
    icon: {
        marginLeft: 8,
        marginRight: 12,
    },
    title: {
        flex: 1, // Take up remaining space
        color: Colors.captionOnBackground, // White text for input
        fontSize: 14,
        textAlign: 'left',
        fontWeight: '500',
        // Important: Remove default padding so it centers correctly
        paddingVertical: 0,
        includeFontPadding: false,
    },
})

export default SecondaryButton