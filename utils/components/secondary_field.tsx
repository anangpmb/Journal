import React from 'react';
import {
    Image,
    StyleProp,
    StyleSheet,
    TextInput,
    TextInputProps,
    View,
    ViewStyle,
} from 'react-native';
// I'm using @expo/vector-icons, which is standard in Expo.
// If you are CLI, install 'react-native-vector-icons'.

// 1. Define the Props Interface
// We extend TextInputProps so our component accepts all standard input props.
interface SecondaryFieldProps extends TextInputProps {
    /** Name of the icon from MaterialCommunityIcons */
    iconName: string;
    /** Optional style for the outer container */
    containerStyle?: StyleProp<ViewStyle>;
}

const SecondaryField: React.FC<SecondaryFieldProps> = ({
    iconName,
    containerStyle,
    style, // Extract style here so it doesn't get passed to TextInput
    ...otherProps // This collects all other props like placeholder, onChangeText, etc.
}) => {
    return (
        <View style={[styles.container, containerStyle]}>
            {/* The Prefix Icon */}
            <Image 
                source={iconName}
                size={24}
                style={styles.icon}
            />

            {/* The Standard TextInput */}
            <TextInput
                // Base styles for text color and layout
                style={[styles.input, style]}
                textAlign='left'
                // Default placeholder color (can be overridden)
                placeholderTextColor="#ADA4A5"
                // Spread all other standard props here!
                {...otherProps}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#382E29', // The dark brown background
        borderRadius: 23, // Fully rounded corners
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginVertical: 8,
        minHeight : 60,
        width: '100%',
    },
    icon: {
        marginRight: 12, // Space between icon and text
    },
    input: {
        flex: 1, // Take up remaining space
        color: '#FFFFFF', // White text for input
        fontSize: 16,
        fontWeight: '500',
        // Important: Remove default padding so it centers correctly
        paddingVertical: 0,
        includeFontPadding: false,
    },
});

export default SecondaryField;