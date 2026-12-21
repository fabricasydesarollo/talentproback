import {z } from "zod";
export const createDescriptorSchema = z.object({
    idCompetencia: z.number().int().positive({ message: "El idCompetencia debe ser un número entero positivo" }),
    descripcion: z.string().min(1, { message: "La descripcion es requerida" }),
});

// Validar por params
export const getByCompetencySchema = z.object({
    idCompetencia: z.string().regex(/^\d+$/, { message: "El idCompetencia debe ser un número entero positivo" }).transform(Number),
});