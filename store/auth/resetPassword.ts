

const resetPasswordQuestions = () => {
    return [
        {
            key: 'otp',
            type: 'numeric',
            keyboardType: "number-pad",
            label: "OTP",
            placeholder: "Enter OTP",
            showIcon: 'password',
        },
        {
            key: 'newPassword',
            type: 'password',
            label: "New Password",
            placeholder: "Enter a new password here",
            secure: true,
            showIcon: 'password',
        },
        {
            key: 'confirmPassword',
            type: 'password',
            label: "Confirm new password",
            placeholder: "Enter password again",
            secure: true,
            showIcon: 'password',
        },
    ]
}

export default resetPasswordQuestions