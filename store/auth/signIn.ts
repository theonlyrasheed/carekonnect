

const signInQuestions = () => {
    return [
        {
            key: 'email',
            type: 'email',
            label: "Email",
            placeholder: "Enter your email here",
            keyboardType: 'email-address',
            showIcon: 'email',
        },
        {
            key: 'password',
            type: 'password',
            label: "Password",
            placeholder: "Enter your password here",
            secure: true,
            showIcon: 'password',
        },
    ]
}

export default signInQuestions