import signUpQuestions from "./signUp";
import signInQuestions from "./signIn";
import resetPasswordQuestions from "./resetPassword";
import forgotPasswordQuestions from "./forgotPassword";

const AuthQuestions = {
    signUp: signUpQuestions(),
    signIn: signInQuestions(),
    forgotPassword: forgotPasswordQuestions(),
    resetPassword: resetPasswordQuestions()
}

export default AuthQuestions