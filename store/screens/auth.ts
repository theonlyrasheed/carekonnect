import ApplicationRoutes from '@/config/routes'

const authScreens = [
    {
        name: ApplicationRoutes.AUTH.SIGNUP.replace("/", ""),
        title: "Sign Up"
    },
    {
        name: ApplicationRoutes.AUTH.SIGNIN.replace("/", ""),
        title: "Sign In"
    },
    {
        name: ApplicationRoutes.AUTH.CONFIRM_EMAIL.replace("/", ""),
        title: "Confirm Email"
    },
    {
        name: ApplicationRoutes.AUTH.SUCCESS.replace("/", ""),
    },
    {
        name: ApplicationRoutes.AUTH.ACCOUNT_RECOVERY.FORGOT_PASSWORD.replace("/", ""),
        title: "Forgot Password"
    },
    {
        name: ApplicationRoutes.AUTH.ACCOUNT_RECOVERY.RESET_PASSWORD.replace("/", ""),
        title: "Reset Password"
    },
    {
        name: ApplicationRoutes.AUTH.ACCOUNT_RECOVERY.SUCCESS.replace("/", ""),
    },
]

export default authScreens