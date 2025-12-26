import { buttonVariants } from "@/components/ui/button"
import Heading from "@/components/ui/Heading"
import { GetSingleCourseAction } from "@/server/courses/action"
import { Book, Eye, Timer } from "lucide-react"
import Link from "next/link"

const SingleCoursePage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params
    const course = await GetSingleCourseAction(Number(id));

    return (
        <div className="flex flex-col justify-center w-full">
            <div className="mt-5 mb-10">
                <Heading title={course.course?.title as string} />
            </div>
            <div className="mx-auto w-full md:w-[500px]">
                {
                    course && course.course &&
                    <div key={course.course.id} className="border rounded-md overflow-hidden pb-4 flex flex-col gap-5 hover:-translate-y-2 duration-300">
                        <div className="relative overflow-hidden w-full mx-auto opacity-70 hover:opacity-100">
                            <img
                                src={`${course.course.imageUrl}`}
                                alt={course.course.title}
                                // fill
                                className="mx-auto object-contain hover:scale-110 duration-300 w-full max-h-full"
                            />
                        </div>
                        <h2 className=" px-3 font-bold text-primary/70 line-clamp-2 capitalize text-center text-2xl">{course.course.title}</h2>
                        <p className=" px-3 text-accent-foreground/50 line-clamp-3">{course.course.desc}</p>

                        <div className="flex items-center flex-wrap text-sm gap-3 px-3">
                            <div className="flex items-center">
                                <span className="flex items-center font-bold text-accent-foreground/50"><Timer /></span>
                                <span className="px-1 text-accent-foreground/80 font-bold">60 hours</span>
                            </div>
                            <div className="flex items-center">
                                <span className="flex items-center font-bold text-accent-foreground/50"><Eye /></span>
                                <span className="px-1 text-accent-foreground/80 font-bold">100 Lectures</span>
                            </div>
                            <div className="flex items-center">
                                <span className="flex items-center font-bold text-accent-foreground/50"><Book /></span>
                                <span className="px-1 text-accent-foreground/80 font-bold">33 Exam</span>
                            </div>
                        </div>

                        <div className="flex flex-col grow justify-end gap-4">
                            <div className="w-full h-0.5 bg-accent"></div>
                            <div className="flex justify-center gap-2 flex-wrap">
                                <Link target="_blank" href={course.course.detailsUrl} className={buttonVariants({ variant: "secondary" })}>
                                    Details
                                </Link>
                                <Link target="_blank" href={course.course.takeUrl} className={`${buttonVariants({ variant: "default" })} bg-amber-600!`}>
                                    Buy NOW
                                </Link>
                            </div>
                        </div>
                    </div>
                }
            </div>
        </div>
    )
}

export default SingleCoursePage

