import CounterUp from '@/components/reactbits/CouterUp';
import Image from 'next/image'

type IProps = {
    title: string;
    count: string;
    type: string;
    best: string;
    imageUrlArray: string[]
}
const AboutComponentInfo = ({ title, count, type, best, imageUrlArray }: IProps) => {
    return (
        <div className='flex flex-col gap-5 border p-4 border-primary rounded-md '>
            <div className='flex justify-between '>
                <h3 className='text-xl font-bold '>{title}</h3>
                <p><span className='text-primary text-4xl font-bold'>
                    <CounterUp
                        from={0}
                        to={Number(count)}
                        separator=","
                        direction="up"
                        duration={1}
                        className="count-up-text"
                    />
                </span> {type}</p>
            </div>
            <div>
                <h4 className='mb-2 text-sm font-semibold'>{best}</h4>
                <div className='flex gap-2 items-start '>
                    {
                        imageUrlArray.map((imageUrl, index) => (
                            <Image
                                key={index}
                                src={imageUrl}
                                alt={title}
                                width={50}
                                height={50}
                                className='object-cover rounded-full'
                            />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default AboutComponentInfo