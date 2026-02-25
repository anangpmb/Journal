import React from "react";
import { GestureResponderEvent, Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { Colors } from "../constants/colors";

interface IconButtonProps {
    icon?: string | undefined
    onPress? : ((event: GestureResponderEvent) => void) | undefined | undefined;
}

const IconButton: React.FC<IconButtonProps> = ({
    icon,
    onPress
}) => {
    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}>
            <View style={style.containerButton}>
                <Image source={icon} style={style.icon}></Image>
            </View>
        </TouchableOpacity>
    )
}

const style = StyleSheet.create({
    containerButton: {
        borderRadius: 23,
        height: 60,
        width: 60,
        backgroundColor: Colors.surfaceButton,
        justifyContent: 'center',
        alignItems : 'center',
        alignContent: 'center',
        margin : 4,
    },
    icon: {
        width: 24,
        height: 24,
        resizeMode: 'contain'
    }
})

export default IconButton;