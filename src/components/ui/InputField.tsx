import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { Colors, EnglishTypography, Layout, Radii, Spacing, UrduTypography } from '@/theme';

import { AppIcon, type AppIconName } from './AppIcon';
import { AppText } from './AppText';

export interface InputFieldProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  leftIcon?: AppIconName;
  isPassword?: boolean;
  isUrdu?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputBackgroundColor?: string;
}

export function InputField({
  label,
  helperText,
  errorText,
  leftIcon,
  isPassword = false,
  isUrdu = false,
  multiline = false,
  containerStyle,
  inputBackgroundColor = Colors.white,
  secureTextEntry,
  ...rest
}: InputFieldProps) {
  const [hidden, setHidden] = useState(isPassword);
  const [focused, setFocused] = useState(false);

  const hasError = Boolean(errorText);
  const borderColor = hasError
    ? Colors.error
    : focused
      ? Colors.primaryGreen
      : Colors.outlineSubtle;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <AppText variant="labelMd" color={Colors.primaryText} style={styles.label}>
          {label}
        </AppText>
      ) : null}

      <View
        style={[
          styles.inputContainer,
          multiline ? styles.multilineContainer : styles.singleLineContainer,
          {
            backgroundColor: inputBackgroundColor,
            borderColor,
            borderWidth: focused || hasError ? 1.5 : 1,
          },
        ]}>
        {leftIcon && !multiline ? (
          <AppIcon name={leftIcon} size={20} color={Colors.onSurfaceVariant} />
        ) : null}

        <TextInput
          placeholderTextColor={Colors.secondaryText}
          secureTextEntry={isPassword ? hidden : secureTextEntry}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          style={[
            styles.input,
            isUrdu ? UrduTypography.urduBody : EnglishTypography.bodyLg,
            isUrdu && styles.urduInput,
            multiline && styles.multilineInput,
          ]}
          {...rest}
        />

        {isPassword ? (
          <Pressable
            onPress={() => setHidden((prev) => !prev)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            style={styles.eyeButton}>
            <AppIcon
              name={hidden ? 'visibility_off' : 'visibility'}
              size={20}
              color={Colors.onSurfaceVariant}
            />
          </Pressable>
        ) : null}
      </View>

      {errorText ? (
        <AppText variant="labelSm" color={Colors.error} style={styles.helper}>
          {errorText}
        </AppText>
      ) : helperText ? (
        <AppText variant="labelSm" color={Colors.onSurfaceVariant} style={styles.helper}>
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    marginLeft: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  singleLineContainer: {
    minHeight: Layout.inputHeight,
  },
  multilineContainer: {
    minHeight: 112,
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    color: Colors.primaryText,
    paddingVertical: 0,
  },
  urduInput: {
    textAlign: 'right',
    writingDirection: 'rtl',
    paddingVertical: 4,
  },
  multilineInput: {
    minHeight: 88,
  },
  eyeButton: {
    padding: 4,
  },
  helper: {
    marginLeft: 2,
  },
});
