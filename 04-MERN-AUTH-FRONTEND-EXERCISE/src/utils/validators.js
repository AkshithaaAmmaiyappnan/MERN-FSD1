
export const validateName = (name) => {
    if (!name.trim()) return "Name is required";
    return "";
};

export const validateEmail = (email) => {
    if (!email.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return "Enter a valid email address";
    }
    return "";
};

export const validatePassword = (password) => {
    if (password.length < 8) return "Password must contain at least 8 characters";
    if (!/[A-Z]/.test(password)) return "Password must contain an uppercase letter";
    if (!/[a-z]/.test(password)) return "Password must contain a lowercase letter";
    if (!/[^A-Za-z0-9]/.test(password)) return "Password must contain a special character";
    return "";
};

export const validateAge = (age) => {
    if (age === "") return "Age is required";
    if (!Number.isInteger(Number(age)) || Number(age) < 18) {
        return "Age must be a whole number of 18 or above";
    }
    return "";
};
