import { z } from "zod";

export const createCompetencySchema = z.object({
    nombre: z.string().min(1, { message: "El nombre es requerido" }),
    descripcion: z.string().optional(),
    idTipo: z.number().int().positive({ message: "El idTipo debe ser un número entero positivo" }),
    idEvaluacion: z.number().int().positive({ message: "El idEvaluacion debe ser un número entero positivo" }),
});

export const asociateCompetencyWithBusinessSchema = z.object({
    idCompetencia: z.number().int().positive({ message: "El idCompetencia debe ser un número entero positivo" }),
    empresas: z.array(z.number().int().positive()).min(1, { message: "Debe seleccionar al menos una empresa" }),
});


export const getByEvaluationSchema = z.object({
    idEvaluacion: z.string().regex(/^\d+$/, { message: "El idEvaluacion debe ser un número entero positivo" }).transform(Number),
});