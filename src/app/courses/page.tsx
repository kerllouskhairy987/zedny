import CounterUp from "@/components/reactbits/CouterUp"
import { buttonVariants } from "@/components/ui/button"
import Heading from "@/components/ui/Heading"
import { GetAllCourseAction } from "@/server/courses/action"
import { Book, Eye, Timer } from "lucide-react"
import Link from "next/link"

const CoursesPage = async () => {
  const courses = await GetAllCourseAction()
  return (
    <section className='section-gap grow container py-10 px:4 md:px-8 bg-accent-foreground/5'>
      <div className="mt-5 mb-10">
        <Heading title="Diplomas on the platform" subTitle="amazing courses ya man" />
      </div>
      <h2 className="font-bold text-3xl text-center py-4 bg-accent-foreground/5 mb-5 rounded-2xl">Website programming</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {
          courses.map(course => (
            <div key={course.id} className="border rounded-md overflow-hidden pb-4 flex flex-col gap-5 hover:-translate-y-2 duration-300">
              <div className="relative overflow-hidden w-full mx-auto opacity-70 hover:opacity-100">
                <img
                  src={`${course.imageUrl}`}
                  alt={course.title}
                  // fill
                  className="mx-auto object-contain hover:scale-110 duration-300 w-full max-h-full"
                />
              </div>
              <h2 className=" px-3 text-2xl text-center font-bold text-primary/70 line-clamp-2 capitalize">{course.title}</h2>
              <p className=" px-3 text-accent-foreground/50 line-clamp-3">{course.desc}</p>

              <div className="flex items-center text-sm gap-3 px-3">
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
                  <Link target="_blank" href={course.detailsUrl} className={buttonVariants({ variant: "secondary" })}>
                    Details
                  </Link>
                  <Link target="_blank" href={course.takeUrl} className={`${buttonVariants({ variant: "default" })} bg-amber-600!`}>
                    Buy NOW
                  </Link>
                </div>
              </div>
            </div>
          )
          )}
      </div>
      <div className="text-center mt-5 text-accent-foreground/50 font-bold text-4xl flex items-center justify-center gap-2">
        <span>We Have</span>
        <div className="text-primary">
          <CounterUp
            from={0}
            to={Number(courses.length)}
            separator=","
            direction="up"
            duration={1}
            className="count-up-text"
          />
        </div>
        <span>Courses</span>
      </div>
    </section>
  )
}

export default CoursesPage