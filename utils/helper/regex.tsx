const emailRegex: RegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const phoneRegex: RegExp = /^(\+?\d{1,3})?[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;

export const validateEmail = (email: string): boolean => {
    return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
    return phoneRegex.test(phone);
};

export enum PasswordStrengthError {
    TOO_SHORT = "MIN_8_CHARS",
    NO_NUMERIC = "NEED_NUMERIC",
    NO_UPPERCASE = "NEED_UPPERCASE",
    NO_SYMBOL = "NEED_SYMBOL",
}

export const validatePassword = (password: string): PasswordStrengthError[] => {
    const errors: PasswordStrengthError[] = [];

    // 1. Check Minimal 8
    if (password.length < 8) {
        errors.push(PasswordStrengthError.TOO_SHORT);
    }

    // 2. Check Numeric
    if (!/\d/.test(password)) {
        errors.push(PasswordStrengthError.NO_NUMERIC);
    }

    // 3. Check Capital
    if (!/[A-Z]/.test(password)) {
        errors.push(PasswordStrengthError.NO_UPPERCASE);
    }

    // 4. Check Symbol
    // This regex covers common symbols: !@#$%^&* etc.
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        errors.push(PasswordStrengthError.NO_SYMBOL);
    }

    return errors;
};

export const passwordCheck = (password: string): string => {

    const missingPasswordRequirements = validatePassword(password)
    const hasError = (error: PasswordStrengthError) => missingPasswordRequirements.includes(error)

    if(hasError(PasswordStrengthError.TOO_SHORT)){
        return "Password must at least 8 characters"
    }

    if(hasError(PasswordStrengthError.NO_NUMERIC)){
        return "Password must contain number"
    }

    if(hasError(PasswordStrengthError.NO_UPPERCASE)){
        return "Password must contain at least 1 uppercase character"
    }

    if(hasError(PasswordStrengthError.NO_SYMBOL)){
        return "Password must contain at least 1 special character"
    }

    return ""

}