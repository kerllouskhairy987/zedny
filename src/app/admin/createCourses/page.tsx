import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import Heading from "@/components/ui/Heading"
import CreateCourseForm from "./CreateCourseForm"
import Image from "next/image"
import { GetAllCourseAction } from "@/server/courses/action"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import BtnDeleteCourse from "./BtnDeleteCourse"
import BtnUpdateCourse from "./BtnUpdateCourse"

const CreateCoursePage = async () => {
    const allCourses = await GetAllCourseAction();

    return (
        <div className="grow max-w-full">
            <div className="mx-auto text-center">
                <Heading title="Create Course" subTitle="We Now Create Course" />
            </div>

            <CreateCourseForm />

            {/* Get All Courses */}
            <div className="max-w-full my-10">
                <Table className="max-w-full overflow-auto">
                    <TableCaption>List Of All Courses</TableCaption>
                    <TableHeader>
                        <TableRow className="font-semibold">
                            <TableHead className="font-semibold w-[100px] max-w-[300px] text-start">
                                title
                            </TableHead>
                            <TableHead className="font-semibold w-[100px] max-w-[300px] text-center">
                                description
                            </TableHead>
                            <TableHead className="font-semibold w-[100px] max-w-[300px] text-center">
                                Details URL
                            </TableHead>
                            <TableHead className="font-semibold w-[100px] max-w-[300px] text-center">
                                Buy Now URL
                            </TableHead>
                            <TableHead className="font-semibold w-[100px] max-w-[300px] text-end">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {allCourses.map((course) => (
                            <TableRow key={course.id} className="text-center">
                                <TableCell className="font-medium w-[100px] max-w-[300px] whitespace-normal wrap-break-word">
                                    <div className="flex items-center gap-1">
                                        {course.imageUrl
                                            ? <div className="relative w-8 h-8 rounded-full overflow-hidden">
                                                <Image
                                                    src={course.imageUrl}
                                                    alt={course.title}
                                                    fill
                                                    className="rounded-full object-center"
                                                />
                                            </div>
                                            : <div className="w-8 h-8 rounded-full bg-gray-400"></div>
                                        }
                                        {course.id + " - " + course.title}
                                    </div>
                                </TableCell>
                                <TableCell className="font-medium w-[100px] max-w-[300px] whitespace-normal wrap-break-word">
                                    {course.desc}
                                </TableCell>
                                <TableCell className="font-medium w-[100px] max-w-[300px] whitespace-normal wrap-break-word">
                                    <Link target="_blank" href={course.detailsUrl} className={buttonVariants({ variant: "secondary" })}>Details</Link>
                                </TableCell>
                                <TableCell className="font-medium w-[100px] max-w-[300px] whitespace-normal wrap-break-word">
                                    <Link target="_blank" href={course.takeUrl} className={buttonVariants({ variant: "default" })}>Buy Now</Link>
                                </TableCell>
                                <TableCell className="flex items-center justify-end gap-3 max-w-fit ms-auto text-right font-medium ">
                                    <Link href={`/admin/courses/${course.id}`} className={buttonVariants({ variant: "ghost" })}>
                                        View
                                    </Link>
                                    {/* <Button variant={"ghost"}>View</Button> */}
                                    <BtnUpdateCourse id={course.id} />
                                    {/* <Button className="mx-4" variant={"secondary"}>Edit</Button> */}
                                    <BtnDeleteCourse id={course.id} />
                                    {/* <Button variant={"destructive"}>Delete</Button> */}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                    <TableFooter>
                        <TableRow>
                            <TableCell colSpan={5} className="text-end">({allCourses?.length}) Courses</TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </div>
        </div>
    )
}

export default CreateCoursePage