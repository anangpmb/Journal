import Ionicons from '@expo/vector-icons/Ionicons';
import { CheckboxProps } from "expo-checkbox";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { Pressable, StyleProp, Text, View, ViewStyle } from "react-native";
import { Colors } from "../constants/colors";
import { appStyle } from "../theme/app_theme";

interface PrimaryCheckboxProps extends CheckboxProps {
    label: string;
    childElement?: React.ReactNode;
    containerStyle?: StyleProp<ViewStyle>;
}

const PrimaryCheckbox: React.FC<PrimaryCheckboxProps> = ({
    label,
    childElement,
    containerStyle,
    ...props
}) => {

    const [isChecked, setIsChecked] = useState(false);

    return (
        <View style={[containerStyle, {
            flexDirection: 'row',
            alignItems: 'center'
        }]}>

            <Pressable
                onPress={() => {
                    setIsChecked(!isChecked)
                }}>
                <LinearGradient
                    colors={isChecked ? [Colors.primary, Colors.primaryDark] : ['transparent', 'transparent']}
                    style={{
                        marginHorizontal: 8,
                        width: 24,
                        height: 24,
                        borderWidth: 1,
                        borderColor: isChecked ? Colors.primary : Colors.captionOnBackground,
                        borderRadius: 6,
                        justifyContent: 'center',
                        alignContent: 'center',
                        alignItems: 'center'
                    }}
                >

                    {isChecked && <Ionicons name="checkmark" size={14} color={Colors.backgroundDark} />}

                </LinearGradient>
            </Pressable>


            <Text style={[appStyle.subtitlePage]}>{label}</Text>
            {childElement && <View>{childElement}</View>}

        </View>
    )
}

export default PrimaryCheckbox;