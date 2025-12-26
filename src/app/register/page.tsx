import Heading from '@/components/ui/Heading'
import RegisterForm from './RegisterForm'

const RegisterPage = () => {
    return (
        <section className="section-gap">
            <div className="my-4">
                <Heading title="Register Now" subTitle="welcome back register now" />
            </div>

            <RegisterForm />
        </section>
    )
}

export default RegisterPage