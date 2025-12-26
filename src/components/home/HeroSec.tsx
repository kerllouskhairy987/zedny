import Image from 'next/image'
import HeroCanvas from '../ui/HeroCanvas'
import Link from 'next/link'
import { ArrowRightCircle } from 'lucide-react'
import { buttonVariants } from '../ui/button'
import TextType from '../reactbits/TextTypeProps'

const HeroSec = async () => {
    return (
        <section className=''>
            <div className="relative w-full h-[500px] overflow-hidden">
                <div className="absolute top-0 left-0 h-full! w-full! -z-10">
                    <HeroCanvas />
                </div>
                <div className="container py-10 grid grid-cols-1 md:grid-cols-2 h-full justify-between gap-10">
                    <div className='flex flex-col gap-5 md:gap-10 justify-center'>
                        <TextType text={[`Welcome To Zedny`, 'Our Courses Website']} typingSpeed={50} />
                        <p className='text-accent-foreground/50 text-lg'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo dolore, distinctio non inventore hic, tempora quaerat accusamus alias quasi odio modi quam vitae dolorum eos saepe voluptas, recusandae nesciunt aut!</p>

                        <div className='flex gap-3'>
                            <Link
                                href={"about"}
                                className={`${buttonVariants({ size: "lg" })}`}

                            >
                                About
                                <ArrowRightCircle className={`w-5! h-5! animate-spin`} />
                            </Link>
                            <Link
                                href={"courses"}
                                className={`${buttonVariants({ variant: "ghost", size: "lg" })}`}

                            >
                                Our Courses
                                <ArrowRightCircle className={`w-5! h-5!`} />
                            </Link>
                        </div>
                    </div>
                    <div className='relative hidden md:block animate-pulse'>
                        <Image src={"/zedny.png"} fill alt='pizza' loading="eager" priority className='object-contain' />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSec