import { ModeToggle } from "@/components/ModeToggle"
import Link from "next/link"
import Navbar from "./Navbar"


const Header = async () => {

    return (
        <header className='sticky top-0 z-50 backdrop-blur-sm'>
            <div className='container py-4  flex items-center lg:justify-between'>
                <Link href={`/`} className='flex items-center w-fit text-primary font-bold uppercase text-2xl'>
                    🏫
                    ZEDNY
                </Link>

                <Navbar />
                <div className='flex gap-2 items-center  justify-end'>
                    <ModeToggle />
                </div>

            </div>
        </header>
    )
}

export default Header