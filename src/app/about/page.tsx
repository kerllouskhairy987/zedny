import Heading from '@/components/ui/Heading'
import AboutComponentInfo from './AboutComponentInfo'
import LogoLoop from '@/components/reactbits/LoopSlider'
import { SliderComponentImage } from '@/components/sliderComponents';

const imageLogos = [
    {
        node:
            <SliderComponentImage
                url='https://media.gettyimages.com/id/2169281842/photo/selling-live-stream-online-marketing-behind-back-office-woman-programer-checking-selling.jpg?s=612x612&w=gi&k=20&c=NaLV10MQdjsG8wF0G8pg8Hz0r0VhIUSNht6-DpFQpBU='
                alt='eng-image'
                name='Eng sara'
            />
    },
    {
        node:
            <SliderComponentImage
                url='https://media.gettyimages.com/id/2169281842/photo/selling-live-stream-online-marketing-behind-back-office-woman-programer-checking-selling.jpg?s=612x612&w=gi&k=20&c=NaLV10MQdjsG8wF0G8pg8Hz0r0VhIUSNht6-DpFQpBU='
                alt='eng-image'
                name='Eng sara'
            />
    },
    {
        node:
            <SliderComponentImage
                url='https://media.gettyimages.com/id/2169281842/photo/selling-live-stream-online-marketing-behind-back-office-woman-programer-checking-selling.jpg?s=612x612&w=gi&k=20&c=NaLV10MQdjsG8wF0G8pg8Hz0r0VhIUSNht6-DpFQpBU='
                alt='eng-image'
                name='Eng sara'
            />
    },
    {
        node:
            <SliderComponentImage
                url='https://media.gettyimages.com/id/2169281842/photo/selling-live-stream-online-marketing-behind-back-office-woman-programer-checking-selling.jpg?s=612x612&w=gi&k=20&c=NaLV10MQdjsG8wF0G8pg8Hz0r0VhIUSNht6-DpFQpBU='
                alt='eng-image'
                name='Eng sara'
            />
    },
    {
        node:
            <SliderComponentImage
                url='https://media.gettyimages.com/id/2169281842/photo/selling-live-stream-online-marketing-behind-back-office-woman-programer-checking-selling.jpg?s=612x612&w=gi&k=20&c=NaLV10MQdjsG8wF0G8pg8Hz0r0VhIUSNht6-DpFQpBU='
                alt='eng-image'
                name='Eng sara'
            />
    },
];

const AboutPage = () => {
    return (
        <section className='section-gap grow  px:4 md:px-8'>
            <div className='container'>
                <Heading subTitle={"amazing place for learning"} title={"ZEDNY"} />
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 my-5">
                        <AboutComponentInfo
                            title={"Our Students"}
                            count={"1000"}
                            type={"student"}
                            best={"Our Best Student"}
                            imageUrlArray={
                                [
                                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTARHCPrgly9x-1TlRPk2jQhRYZ3SrWEnp-cA&s",
                                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTARHCPrgly9x-1TlRPk2jQhRYZ3SrWEnp-cA&s",
                                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTARHCPrgly9x-1TlRPk2jQhRYZ3SrWEnp-cA&s",
                                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTARHCPrgly9x-1TlRPk2jQhRYZ3SrWEnp-cA&s",
                                ]
                            }
                        />

                        <AboutComponentInfo
                            title={"Our Services"}
                            count={"600"}
                            type={"services"}
                            best={"Our Best services"}
                            imageUrlArray={
                                [
                                    "https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png",
                                    "https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png",
                                    "https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png",
                                    "https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png",
                                ]
                            }
                        />

                        <AboutComponentInfo
                            title={"Our Instructors"}
                            count={"500"}
                            type={"instructor"}
                            best={"Our Best Instructor"}
                            imageUrlArray={
                                [
                                    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/250px-Unofficial_JavaScript_logo_2.svg.png",
                                    "https://pbs.twimg.com/profile_images/1785867863191932928/EpOqfO6d_400x400.png",
                                    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/1200px-Python-logo-notext.svg.png",
                                    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Sass_Logo_Color.svg/1200px-Sass_Logo_Color.svg.png",
                                ]
                            }
                        />
                    </div>
                </div>
            </div>

            <div>
                <Heading subTitle={"Our Instructors"} title={"ZEDNY"} />
                <div className="my-10 w-full bg-transparent flex items-center relative overflow-hidden text-center" >
                    <LogoLoop
                        logos={imageLogos}
                        speed={150}
                        direction="right"
                        logoHeight={10}
                        gap={40}
                        pauseOnHover
                        fadeOut
                    />
                    <LogoLoop
                        logos={imageLogos}
                        speed={150}
                        direction="left"
                        logoHeight={10}
                        gap={40}
                        pauseOnHover
                        fadeOut
                    />
                </div>
            </div>
        </section>
    )
}

export default AboutPage