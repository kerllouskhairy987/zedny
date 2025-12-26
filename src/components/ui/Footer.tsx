import { FacebookIcon, Instagram, MessageCircle, TwitterIcon } from 'lucide-react'
import Link from 'next/link'

const Footer = () => {
    return (
        <footer className='bg-accent py-10 flex flex-col gap-5'>
            <div className='flex items-center gap-3 mb-5'>
                <div className='w-full h-px bg-accent-foreground'></div>
                <div className='flex gap-2'>
                    <div className="w-10 h-10 p-1 rounded-full flex items-center justify-center bg-[#1877F2] hover:bg-[#145dbf]">
                        <Link href={'#'}>
                            <FacebookIcon className="w-6 h-6 text-white" />
                        </Link>
                    </div>

                    <div className="w-10 h-10 p-1 rounded-full flex items-center justify-center bg-[#1DA1F2] hover:bg-[#0d95e8]">
                        <Link href={'#'}>
                            <TwitterIcon className="w-6 h-6 text-white" />
                        </Link>
                    </div>

                    <div className="w-10 h-10 p-1 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#515bd4] hover:opacity-90">
                        <Link href={'#'}>
                            <Instagram className="w-6 h-6 text-white" />
                        </Link>
                    </div>

                    <div className="w-10 h-10 p-1 rounded-full flex items-center justify-center bg-[#25D366] hover:bg-[#1ebe57]">
                        <Link href={'#'}>
                            <MessageCircle className="w-6 h-6 text-white" />
                        </Link>
                    </div>
                </div>
                <div className='w-full h-px bg-accent-foreground'></div>
            </div>
            <div className='text-center'>
                <Link href={'/'} className={"text-primary text-2xl font-bold"}>ZEDNY</Link>
                <p className='text-lg'>Copyright © 2020 Zedny Educational Services S.A.E - All Rights Reserved</p>
            </div>

            <div className='flex gap-5 items-center justify-center'>
                <div>
                    <Link href={'/'} className='text-primary text-lg hover:underline'>Terms Of Service</Link>
                </div>
                <div className='w-px h-8 bg-accent-foreground'></div>
                <div>
                    <Link href={'/'} className='text-primary text-lg hover:underline'>Privacy Policy</Link>
                </div>
                <div className='w-px h-8 bg-accent-foreground'></div>
                <div>
                    <Link href={'/'} className='text-primary text-lg hover:underline'>Cookie Policy</Link>
                </div>
            </div>
        </footer>
    )
}

export default Footer