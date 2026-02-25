import React, { useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle
} from 'react-native';
import Animated, { interpolate, interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

// Define the colors based on your image
const COLORS = {
  background: '#221F1E',
  label: '#8E7F7A',
  text: '#FFFFFF',
  underlineDefault: '#3D3430',
  underlineError: '#FF5E5E',
  errorText: '#FF5E5E',
  link: '#FF7F36',
};

interface PrimaryFieldProps extends TextInputProps {
  label: string;
  error?: string;
  rightElement?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
}

const PrimaryField: React.FC<PrimaryFieldProps> = ({
  label,
  error,
  rightElement,
  containerStyle,
  style,
  ...props
}) => {
  const isError = !!error;
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState(props.defaultValue !== undefined && props.defaultValue !== "" ? true : false);

  // 1. Progress value: 0 is idle, 1 is floating
  const progress = useSharedValue(value ? 1 : 0);

  // 2. React to focus or value changes
  const handleFocus = () => {
    setIsFocused(true);
    progress.value = withTiming(1, { duration: 200 });
  };

  const handleBlur = () => {
    if (!value) {
      setIsFocused(false);
      progress.value = withTiming(0, { duration: 200 });
    }
  };

  // 3. Create the animated style for the label
  const animatedLabelStyle = useAnimatedStyle(() => {
    return {
      // Moves the label up by 25 pixels
      transform: [
        { translateY: interpolate(progress.value, [0, 1], [40, 8]) },
        { translateX: interpolate(progress.value, [0, 1], [0, -24]) },
        { scale: interpolate(progress.value, [0, 1], [1, 0.85]) },
      ],
      // Changes color from Grey to Orange
      color: interpolateColor(
        progress.value,
        [0, 1],
        ['#8E7F7A', '#FF7F36']
      ),
    };
  });

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {/* 1. Top Label */}
      <Animated.Text style={[animatedLabelStyle, styles.label]}>
        {label}
      </Animated.Text>

      <View style={styles.inputContainer}>
        {/* 2. The Actual Input */}
        <TextInput
          {...props}
          style={[style, styles.input]}
          selectionColor={COLORS.link}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChangeText={(text) => {
            setValue(text !== "")
            if (props.onChangeText) {
              props.onChangeText(text);
            }
          }}
          cursorColor="#FF7F36"
        />

        {/* 3. Optional Right Element (e.g., "Forgot?") */}
        {rightElement && <View style={styles.rightElement}>{rightElement}</View>}
      </View>

      {/* 4. The Underline (Changes color on error) */}
      <View
        style={[
          styles.underline,
          isError ? styles.underlineError : styles.underlineDefault
        ]}
      />

      {/* 5. Error Message */}
      {isError && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    color: COLORS.label,
    fontSize: 14,
    marginBottom: 4,
    transform: [
      { translateX: 14 }, // Move 50 units right
      { translateY: 50 },
      { scale: 1 }], // Move 20 units up],
    fontFamily: 'Baloo2-Regular', // Using your loaded font
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: 18,
    paddingVertical: 16,
    fontFamily: 'Baloo2',
  },
  rightElement: {
    marginLeft: 10,
  },
  underline: {
    height: 1.5,
    marginTop: 2,
  },
  underlineDefault: {
    backgroundColor: COLORS.underlineDefault,
  },
  underlineError: {
    backgroundColor: COLORS.underlineError,
  },
  errorText: {
    color: COLORS.errorText,
    fontSize: 12,
    marginTop: 8,
    fontFamily: 'Baloo2',
  },
});

export default PrimaryField;