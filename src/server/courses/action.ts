"use server";

import { validationError } from "@/enums";
import { prisma } from "@/lib/prisma";
import { createCourseSchema } from "@/validations";
import { revalidatePath } from "next/cache";

export type CreateActionState = {
    message?: string
    error: validationError,
    status: number
    formData: FormData
}

// ------------------------------------ Create Course Action ------------------------------------
export const CreateCourseAction = async (prevState: CreateActionState | undefined, formData: FormData): Promise<CreateActionState> => {

    // data 
    const title = formData.get("title") as string;
    const imageUrl = formData.get("imageUrl") as string;
    const desc = formData.get("desc") as string;
    const detailsUrl = formData.get("detailsUrl") as string;
    const takeUrl = formData.get("takeUrl") as string;

    const raw = {
        imageUrl,
        title,
        desc,
        detailsUrl,
        takeUrl
    }

    // validations
    const result = createCourseSchema.safeParse(raw);

    if (!result.success) {
        return {
            message: result.error.issues[0].message,
            error: result.error.flatten().fieldErrors as validationError,
            status: 400,
            formData
        }
    }

    try {
        await prisma.course.create({
            data: {
                imageUrl,
                title,
                desc,
                detailsUrl,
                takeUrl
            }
        })

        revalidatePath("/admin/courses")
        revalidatePath("/courses")

        return {
            message: "course created successfully",
            error: {},
            status: 201,
            formData: new FormData()
        }
    } catch (error) {
        console.log(error)
        return {
            message: "internal server error",
            error: {},
            status: 500,
            formData
        }
    }
}

// ------------------------------------ Get All Course Action ------------------------------------
export const GetAllCourseAction = async () => {
    const allCourses = await prisma.course.findMany({
        orderBy: {
            id: "asc"
        }
    })
    return allCourses
}

// ------------------------------------ Delete Course Action ------------------------------------
export async function DeleteCourseAction(id: number) {
    await prisma.course.delete({
        where: {
            id: Number(id)
        }
    })
    revalidatePath("/admin/courses")
    revalidatePath("/courses")
}

// ------------------------------------ Get Single Course Action ------------------------------------
export async function GetSingleCourseAction(id: number) {
    try {
        const course = await prisma.course.findUnique({
            where: {
                id: Number(id)
            }
        })
        return {
            message: "course fetched successfully",
            error: {},
            status: 200,
            course
        }
    } catch (error) {
        console.log(error)
        return {
            message: "internal server error",
            error: {},
            status: 500
        }
    }
}

// ------------------------------------ Update Single Course Action ------------------------------------
export async function UpdateSingleCourseAction(
    prevState: CreateActionState | undefined,
    id: number,
    formData: FormData
): Promise<CreateActionState | undefined> {

    const title = formData.get("title") as string;
    const imageUrl = formData.get("imageUrl") as string;
    console.log("image url from server:", imageUrl)
    const desc = formData.get("desc") as string;
    const detailsUrl = formData.get("detailsUrl") as string;
    const takeUrl = formData.get("takeUrl") as string;

    const raw = {
        imageUrl,
        title,
        desc,
        detailsUrl,
        takeUrl
    }

    const result = createCourseSchema.safeParse(raw);
    if (result.success === false) {
        return {
            message: result.error.issues[0].message,
            error: result.error.flatten().fieldErrors as validationError,
            status: 400,
            formData
        }
    }

    try {
        await prisma.course.update({
            where: {
                id: Number(id)
            },
            data: {
                imageUrl,
                title,
                desc,
                detailsUrl,
                takeUrl
            },
        })

        revalidatePath(`/`)
        revalidatePath("/admin/courses")
        revalidatePath(`/admin/courses/${id}`)
        revalidatePath("/courses")
        return {
            message: "course updated successfully",
            error: {},
            status: 200,
            formData
        }
    } catch (error) {
        console.log(error)
        return {
            message: "internal server error",
            error: {},
            status: 500,
            formData
        }
    }
}
