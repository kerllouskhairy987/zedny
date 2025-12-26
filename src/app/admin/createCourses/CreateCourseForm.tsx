"use client";

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useActionState, useEffect, useState } from "react";
import Image from "next/image";
import Spinner from "@/components/ui/Spinner";
import { CreateActionState, CreateCourseAction } from "@/server/courses/action";
import toast from "react-hot-toast";


const CreateCourseForm = () => {

    // Start Uploading Image Functionality On Cloudinary
    const [isUploading, setIsUploading] = useState(false);
    const [imageUrlUpload, setImageUrlUpload] = useState("");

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
            setImageUrlUpload(imageUrl.url)
        } catch (error) {
            console.log(error)
            setIsUploading(false)
        } finally {
            setIsUploading(false)
        }
    }
    // End Uploading Image Functionality On Cloudinary

    const initialState: CreateActionState = {
        message: "",
        error: {},
        status: 0,
        formData: new FormData(),
    }
    const [state, action, isPending] = useActionState(CreateCourseAction, initialState);

    useEffect(() => {
        if (state.status === 201 && state.message && !isPending) {
            toast.success(state.message as string, { duration: 3000 });
            setImageUrlUpload("");
        }
        if ((state.status === 400 || state.status === 500 || state.status === 404) && state.message && !isPending) {
            toast.error(state.message as string, { duration: 3000 });
        }
    }, [state.message, state.status, isPending])

    return (
        <form action={action} className="max-w-full mx-auto mt-10 flex flex-col gap-5">
            <div className="flex flex-col gap-1 ">
                <Label className="font-semibold text-lg" htmlFor="imageUrl">Choose Image</Label>
                {/* this input for sending image url to server with form data */}
                {imageUrlUpload && <input type="hidden" name="imageUrl" value={imageUrlUpload} />}

                {
                    isUploading ? <p>Uploading Image ...</p> : imageUrlUpload ? <Image
                        src={imageUrlUpload}
                        alt="uploaded image"
                        width={100} height={100}
                    /> : (
                        <Input className="border" type="file" name="imageUrl" id="imageUrl"
                            onChange={handleFileUpload}
                        />
                    )
                }
                {
                    state.error && state.error.imageUrl &&
                    <span className="text-sm text-red-500">{state.error.imageUrl}</span>
                }
            </div>

            <div className="flex flex-col gap-1 ">
                <Label className="font-semibold text-lg" htmlFor="title">title</Label>
                <Input
                    type="text"
                    name="title"
                    id="title"
                    placeholder="ادخل اسم الشهادة"
                    defaultValue={state.formData.get("title") as string}
                />
                {
                    state.error && state.error.title &&
                    <span className="text-sm text-red-500">{state.error.title}</span>
                }
            </div>

            <div className="flex flex-col gap-1 ">
                <Label className="font-semibold text-lg" htmlFor="desc">description</Label>
                <Input type="text" name="desc"
                    defaultValue={state.formData.get("desc") as string}
                    id="desc" placeholder="Enter Your Description" />
                {
                    state.error && state.error.desc &&
                    <span className="text-sm text-red-500">{state.error.desc}</span>
                }
            </div>

            <div className="flex flex-col gap-1 ">
                <Label className="font-semibold text-lg" htmlFor="detailsUrl">Details Url</Label>
                <Input type="text" name="detailsUrl"
                    defaultValue={state.formData.get("detailsUrl") as string}
                    id="detailsUrl" placeholder="Enter Your Description" />
                {
                    state.error && state.error.detailsUrl &&
                    <span className="text-sm text-red-500">{state.error.detailsUrl}</span>
                }
            </div>

            <div className="flex flex-col gap-1 ">
                <Label className="font-semibold text-lg" htmlFor="takeUrl">Buy NOW Url</Label>
                <Input type="text" name="takeUrl"
                    defaultValue={state.formData.get("takeUrl") as string}
                    id="takeUrl" placeholder="Enter Your Description" />
                {
                    state.error && state.error.takeUrl &&
                    <span className="text-sm text-red-500">{state.error.takeUrl}</span>
                }
            </div>

            <Button type="submit" disabled={isPending}>
                {isPending ? <Spinner /> : "Add Course"}
            </Button>
        </form>
    )
}

export default CreateCourseForm
