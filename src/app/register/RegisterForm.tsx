import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"

const RegisterForm = () => {
    return (
        <form
            action=""
            className="relative md:w-[500px] mx-auto flex flex-col w-full items-center gap-5 p-5 rounded-md border-l-primary border-r-primary border overflow-hidden"
        >
            <span className="border-anim"></span>

            <div className="w-full flex flex-col gap-2">
                <Label htmlFor="username">Username</Label>
                <Input type="text" name="username" id="username" />
            </div>

            <div className="w-full flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input type="email" name="email" id="email" />
            </div>

            <div className="w-full">
                <div className="flex flex-col gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input type="password" name="password" id="password" />
                </div>
                <div className="mt-1 flex items-center justify-end gap-1 text-sm">
                    <Checkbox /> <span className="text-primary underline cursor-pointer">show password</span>
                </div>
            </div>

            <Button type="submit" className="w-full">Submit</Button>

            <div className="flex gap-px">
                <p>have an account?</p>
                <Link href={"/login"} className="text-primary underline">Login Now</Link>
            </div>
        </form>

    )
}

export default RegisterForm