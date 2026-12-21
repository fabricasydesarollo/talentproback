import { z } from "zod";

export const asignNivelCompetency = z.object({
  idCompetencia: z.number().int().positive({ message: "El idCompetencia debe ser un número entero positivo" }),
  niveles: z.array(z.number().int().positive()).min(1, { message: "Debe seleccionar al menos un nivel" }),
})