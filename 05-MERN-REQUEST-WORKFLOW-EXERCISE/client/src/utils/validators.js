
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;

// REGISTER VALIDATION
export const validateRegister = (data) => {
    const errors = [];

    if (!data.name?.trim()) errors.push("Name is required");
    if (!data.email?.trim()) errors.push("Email is required");
    else if (!emailPattern.test(data.email.trim())) errors.push("Please enter a valid email");

    if (!data.password) errors.push("Password is required");
    else if (!passwordPattern.test(data.password)) {
        errors.push("Password must contain at least 8 characters, uppercase, lowercase and a special character");
    }

    const age = Number(data.age);
    if (data.age === "" || data.age === undefined) {
        errors.push("Age is required");
    } else if (!Number.isInteger(age) || age < 18) {
        errors.push("Age must be a whole number, 18 or above");
    }

    return errors;
};

// LOGIN VALIDATION
export const validateLogin = (data) => {
    const errors = [];

    if (!data.email?.trim()) errors.push("Email is required");
    else if (!emailPattern.test(data.email.trim())) errors.push("Please enter a valid email");

    if (!data.password) errors.push("Password is required");

    return errors;
};

// REQUEST VALIDATION
export const validateRequest = (data) => {
    const errors = [];

    const loanTypes = ["HOME", "PERSONAL", "EDUCATION", "VEHICLE"];

    if (!loanTypes.includes(data.loanType)) {
        errors.push("Please select a valid loan type");
    }

    const amount = Number(data.amount);
    if (data.amount === "" || !Number.isFinite(amount)) {
        errors.push("Loan amount is required");
    } else if (amount < 10000 || amount > 10000000) {
        errors.push("Loan amount must be between 10000 and 10000000");
    }

    const tenure = Number(data.tenureMonths);
    if (data.tenureMonths === "" || !Number.isInteger(tenure)) {
        errors.push("Tenure must be a whole number");
    } else if (tenure < 6 || tenure > 360) {
        errors.push("Tenure must be between 6 and 360 months");
    }

    const purpose = data.purpose?.trim() || "";
    if (purpose.length < 10 || purpose.length > 200) {
        errors.push("Purpose must be between 10 and 200 characters");
    }

    return errors;
};

// APPROVAL / REJECTION VALIDATION
export const validateDecision = (status, remarks) => {
    const errors = [];

    if (!["APPROVED", "REJECTED"].includes(status)) {
        errors.push("Status must be APPROVED or REJECTED");
    }

    if (status === "REJECTED" && !remarks?.trim()) {
        errors.push("Remarks are required when rejecting a request");
    }

    if (remarks && remarks.length > 300) {
        errors.push("Remarks cannot exceed 300 characters");
    }

    return errors;
};

