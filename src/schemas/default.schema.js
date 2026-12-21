import {z} from "zod";

export const createDefaultSchema = z.object({
    nombre: z.string().min(1, { message: "El nombre es requerido" })
});