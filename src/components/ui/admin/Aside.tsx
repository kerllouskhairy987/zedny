import Link from "next/link"
import { buttonVariants } from "../button"

const Aside = () => {
    return (
        <aside className="flex flex-col gap-3">
            <Link href="/" className={buttonVariants({ variant: "default" })}>Home</Link>
            <Link href="/admin/createCourses" className={buttonVariants({ variant: "default" })}>Create Courses</Link>
        </aside>
    )
}

export default Aside