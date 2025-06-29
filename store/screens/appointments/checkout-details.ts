

const checkoutQuestions = () => {
    return [
        {
            key: 'name',
            type: 'text',
            label: "Name",
            placeholder: "Temidayo Thomas",
            keyboardType: 'default',
            showIcon: 'user',
        },
        {
            key: 'phonenumber',
            type: 'numeric',
            label: "Phone Number",
            placeholder: "0809054667",
            keyboardType: 'numeric',
            showIcon: 'phone',
        },
        {
            key: 'address',
            type: 'text',
            label: "Address",
            placeholder: "55, Soft Avenue, Ikorodu",
            keyboardType: 'default',
            showIcon: 'address',
        },
    ]
}

export default checkoutQuestions