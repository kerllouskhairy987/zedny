"use client";

import { Button, buttonVariants } from '@/components/ui/button';
import { Routes } from '@/enums';
import { Menu, XIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const Navbar = () => {
    // const session = useClientSession(initialSession);
    const pathname = usePathname()
    const [openMenu, setOpenMenu] = useState<boolean>(false)

    const links = [
        { id: crypto.randomUUID(), title: "Home", href: Routes.Home },
        { id: crypto.randomUUID(), title: "About", href: Routes.About },
        { id: crypto.randomUUID(), title: "Our Courses", href: Routes.OurCourses },
        { id: crypto.randomUUID(), title: "Admin", href: Routes.Admin },
        { id: crypto.randomUUID(), title: "login", href: Routes.Login },
    ]

    // const isAdmin = session.data?.user.role === UserRole.ADMIN;

    return (
        <nav className='flex grow justify-end lg:block lg:justify-center lg:grow-0'>
            <Button variant={"outline"} size={"icon"} className='lg:hidden me-2' onClick={() => setOpenMenu(true)}>
                <Menu className='w-6! h-6!' />
            </Button>
            <ul className={`
        transition-all duration-300 backdrop-blur-sm bg-accent-foreground/5 text-xl p-10 flex
        fixed top-0 ${openMenu ? "left-0 z-100" : "-left-full"} w-full flex-col items-start
        lg:static lg:w-fit lg:py-2 lg:rounded-full lg:flex-row lg:items-center gap-5
        `}>
                <Button variant={"destructive"} size={"icon"} className='lg:hidden ms-auto' onClick={() => setOpenMenu(false)}>
                    <XIcon className='w-6! h-6!' />
                </Button>
                {links.map((link) => (
                    <li key={link.id}>
                        <Link
                            href={`${link.href}`}
                            onNavigate={() => setOpenMenu(false)}
                            className={`
                                ${pathname === `${link.href}` ? "text-primary" : ""}
                                text-accent-foreground/50 hover:text-primary font-semibold py-2 text-xl
                                ${link.href === '/login' ? buttonVariants({ variant: "default" }) : link.href === "/register" && buttonVariants({ variant: "outline" })}
                                `}
                        >
                            {link.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navbar