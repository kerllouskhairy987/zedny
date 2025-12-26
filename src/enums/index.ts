export enum Routes {
    Home = "/",
    About = "/about",
    OurCourses = "/courses",
    Admin = "/admin",
    Login = "/login",
    Register = "/register"
}

export type validationError =
    | {
        [key: string]: string
    }
    | undefined