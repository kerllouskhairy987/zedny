"use client";

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CreateActionState, GetSingleCourseAction, UpdateSingleCourseAction } from "@/server/courses/action";
import Image from "next/image"
import { useActionState, useEffect, useState } from "react";
import toast from "react-hot-toast";
import Spinner from "@/components/ui/Spinner";
import { Course } from "../../../../generated/prisma/client";

type IProps = {
    id: number;
}

export function BtnUpdateCourse({ id }: IProps) {
    const [defaultData, setDefaultData] = useState({} as Course);
    const [isGetting, setIsGetting] = useState(false);
    const [imageUrlUpdated, setImageUrlUpdated] = useState(defaultData.imageUrl);
    const [isUploading, setIsUploading] = useState(false);
    const [show, setShow] = useState(false);

    // Get Default Data For Update
    const handleGetDefaultData = async (id: number) => {
        try {
            setIsGetting(true);
            const res = await GetSingleCourseAction(id);
            setIsGetting(false);
            setImageUrlUpdated(res.course?.imageUrl as string);
            if (res.course) {
                setDefaultData(res.course)
            }
            if (res.status === 200) {
                toast.success(res.message)
            }
            if (res.status === 500) {
                toast.error(res.message)
            }
        } catch (error) {
            console.log(error)
        } finally {
            setIsGetting(false)
        }
    }

    // Upload Image
    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]

        if (!file) return;

        const data = new FormData()
        data.append("file", file)   // key, value
        data.append("upload_preset", "First_time_using_cloudinary")  // from cloudinary
        data.append("cloud_name", "djabelihk")   // from cloudinary (API key top next to Cloud name)

        try {
            setIsUploading(true)
            const res = fetch("https://api.cloudinary.com/v1_1/djabelihk/image/upload", {  // search for [cloudinary api base url]
                method: "post",
                body: data
            })
            const imageUrl = await res.then((res) => res.json())
            setImageUrlUpdated(imageUrl.url)
        } catch (error) {
            console.log(error)
            setIsUploading(false)
        } finally {
            setIsUploading(false)
        }
    }

    // Update Course Action
    const initialState: CreateActionState = {
        message: "",
        error: {},
        status: 200,
        formData: new FormData()
    };
    const [state, action, pending] = useActionState(
        (prevState: CreateActionState | undefined, formData: FormData) =>
            UpdateSingleCourseAction(prevState, id, formData),
        initialState
    );

    useEffect(() => {
        if (state?.status === 200 && state.message && !pending) {
            toast.success(state.message);
            setShow(false);
        }
        if (state?.status === 500 && state.message && !pending) {
            toast.error(state.message);
        }
    }, [state, pending]);

    return (
        <Dialog open={show} onOpenChange={setShow}>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    onClick={() => {
                        handleGetDefaultData(id);
                        setShow(true);
                    }}
                >
                    {isGetting ? <Spinner /> : "Update"}
                </Button>
            </DialogTrigger>
            {
                !isGetting &&
                <DialogContent className="sm:max-w-[425px] max-h-[calc(100vh-100px)] overflow-scroll">
                    <form action={action}>
                        <DialogHeader>
                            <DialogTitle>Edit Course</DialogTitle>
                            <DialogDescription>
                                Make changes to your course here. Click save when you&apos;re
                                done.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4">
                            {/* Image */}
                            <div className="grid gap-3">
                                <Label htmlFor="imageUrl">Update Image</Label>
                                {
                                    imageUrlUpdated &&
                                    <input
                                        type="hidden"
                                        name="imageUrl"
                                        id="imageUrl"
                                        value={imageUrlUpdated}
                                    />
                                }
                                {
                                    isUploading
                                        ? <p>Uploading Image ...</p>
                                        : <>
                                            <Input
                                                className="border"
                                                type="file"
                                                id="imageUrl"
                                                onChange={handleFileUpload}
                                            />
                                            <Image
                                                src={imageUrlUpdated}
                                                alt="uploaded image"
                                                width={100} height={100}
                                            />
                                        </>
                                }
                                {
                                    state?.error && state.error.imageUrl &&
                                    <span className="text-sm text-red-500">{state.error.imageUrl}</span>
                                }
                            </div>

                            {/* Title */}
                            <div className="grid gap-3">
                                <Label htmlFor="title">Title</Label>
                                <Input id="title" name="title" defaultValue={defaultData.title} />
                                {
                                    state?.error && state.error.title &&
                                    <span className="text-sm text-red-500">{state.error.title}</span>
                                }
                            </div>

                            {/* Description */}
                            <div className="grid gap-3">
                                <Label htmlFor="desc">Description</Label>
                                <Input id="desc" name="desc" defaultValue={defaultData.desc} />
                                {
                                    state?.error && state.error.desc &&
                                    <span className="text-sm text-red-500">{state.error.desc}</span>
                                }
                            </div>

                            {/* detailsUrl */}
                            <div className="grid gap-3">
                                <Label htmlFor="detailsUrl">Details Url</Label>
                                <Input id="detailsUrl" name="detailsUrl" defaultValue={defaultData.detailsUrl} />
                                {
                                    state?.error && state.error.detailsUrl &&
                                    <span className="text-sm text-red-500">{state.error.detailsUrl}</span>
                                }
                            </div>

                            {/* takeUrl */}
                            <div className="grid gap-3">
                                <Label htmlFor="takeUrl">Take Url</Label>
                                <Input id="takeUrl" name="takeUrl" defaultValue={defaultData.takeUrl} />
                                {
                                    state?.error && state.error.takeUrl &&
                                    <span className="text-sm text-red-500">{state.error.takeUrl}</span>
                                }
                            </div>

                        </div>
                        <DialogFooter className="mt-5">
                            <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button type="submit">
                                {pending ? <Spinner /> : "Save changes"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            }
        </Dialog>
    )
}


export default BtnUpdateCourse