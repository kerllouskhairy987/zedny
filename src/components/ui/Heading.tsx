import UnderLineTitle from "@/SVG";

type TProps = {
    subTitle?: string;
    title: string;
}
const Heading = ({ subTitle, title }: TProps) => {
    return (
        <div className="text-center">
            {subTitle && <span className="text-accent-foreground/50 text-lg uppercase line-clamp-1">{subTitle}</span>}
            <h2 className="text-primary font-semibold text-2xl md:text-3xl capitalize line-clamp-1">{title}</h2>
            <UnderLineTitle />
        </div>
    )
}

export default Heading