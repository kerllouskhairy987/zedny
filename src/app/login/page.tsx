
import Heading from "@/components/ui/Heading"
import LoginForm from "./LoginForm"

const LoginPage = () => {
    return (
        <section className="section-gap">
            <div className="my-4">
                <Heading title="Login Now" subTitle="welcome back login now" />
            </div>

            <LoginForm />
        </section>
    )
}

export default LoginPage