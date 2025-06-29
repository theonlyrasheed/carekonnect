

const forgotPasswordQuestions = () => {
    return [
        {
            key: 'email',
            type: 'email',
            label: "Email",
            placeholder: "Enter your email here",
            keyboardType: 'email-address',
            showIcon: 'email',
        },
    ]
}

export default forgotPasswordQuestions