import {z} from "zod";
export const FormSchema = z.object({
    file:z.instanceof(File,{message:"Please upload a file"}),
    description:z.string().trim().min(10,{message:"Please provide more details (at least 10 characters)"}).max(1000,{message:"Description is too long (maximum 1000 characters)"})
})
export type FormData = z.infer<typeof FormSchema>;