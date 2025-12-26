import Image from "next/image";

interface ISliderComponentImageProps {
    url: string
    alt: string
    name: string
}

export const SliderComponentImage = ({ url, alt, name }: ISliderComponentImageProps) => {
    return (
        <div>
            <div className="relative w-[200px] h-[200px]">
                <Image
                    src={url}
                    alt={alt}
                    fill
                    className="object-cover "
                />
            </div>
            <h2 className="font-bold text-xl">{name}</h2>
        </div>
    )
}