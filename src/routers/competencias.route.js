import { Router } from "express";
import {
  asignarDescriptoresNivelCargo,
  assignEvaluationCompetencies,
  assingBusinessCompetency,
  competencyByEvaluation,
  crearCompetencia,
  crearTipoCompetencia,
  obtenerCompetencia,
  obtenerTiposCompetencia,
} from "../controllers/competencias.controller.js";
import { validateParams, validateRequest } from "../middleware/validateSchema.js";
import { asociateCompetencyWithBusinessSchema, createCompetencySchema, getByEvaluationSchema } from "../schemas/competencias.schema.js";
import { createDefaultSchema } from "../schemas/default.schema.js";
import { createDescriptorSchema, getByCompetencySchema } from "../schemas/descriptores.schema.js";
import { crearDescriptor, obtenerDescriptor, obtenerDescriptores } from "../controllers/descriptores.controller.js";
import { asignNivelCompetency } from "../schemas/niveles.schema.js";
import { asignNivelesCompetency } from "../controllers/niveles.controller.js";

const router = Router();

router.route("/").get(obtenerCompetencia).post(validateRequest(createCompetencySchema), crearCompetencia);


router.route("/descriptores").get(obtenerDescriptores).post(validateRequest(createDescriptorSchema), crearDescriptor);
router.route("/descriptores/:idCompetencia").get(validateParams(getByCompetencySchema), obtenerDescriptor);

router.route("/tipo")
.get(obtenerTiposCompetencia)
  .post(validateRequest(createDefaultSchema), crearTipoCompetencia);

router.route("/assignEvaluation").post(assignEvaluationCompetencies);
router.route("/assignBusiness").put(validateRequest(asociateCompetencyWithBusinessSchema), assingBusinessCompetency)

router.route("/asignarCompCargo").post(validateRequest(asignNivelCompetency), asignNivelesCompetency);
router.route("/asignarDescCargo").post(asignarDescriptoresNivelCargo);

router.route("/:idEvaluacion").get(validateParams(getByEvaluationSchema), competencyByEvaluation)

export default router;
