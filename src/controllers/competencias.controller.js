import {
  Competencias,
  CompetenciasNivelesCargo,
} from "../models/competencias.model.js";
import { Empresas } from "../models/empresas.model.js";
import { DescriptoresNivelesCargo } from "../models/evaluaciones.model.js";
import evaluationService from "../services/competencias.services.js";
import competencyTypeService from "../services/competenciesType.services.js";

export const crearTipoCompetencia = async (req, res, next) => {
  try {
    const { nombre } = req.body;
    const response = await competencyTypeService.createTypeCompetency({ nombre });
    res.status(200).json({ message: "Ok", data: response });
  } catch (error) {
    next(error);
  }
};

export const obtenerTiposCompetencia = async (req, res, next) => {
  try {
    const respuesta = await competencyTypeService.getAllTypesCompetencies();
    res.status(200).json({ message: "Ok", data: respuesta });
  } catch (error) {
    next(error);
  }
};

export const assingBusinessCompetency = async (req, res, next) => {
  try {
    const payload = req.body
    const response = await evaluationService.asociateCompetencyWithBusiness(payload)
    res.status(200).json({ message: "Ok", data: response });
  } catch (error) {
    next(error);
  }
}

export const assignEvaluationCompetencies = async (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload.idEvaluacion || !Array.isArray(payload.competencias)) {
      return res.status(400).json({ message: "'idEvaluacion' and 'competencias' are required." });
    }
    const result = await evaluationService.assignCompetencies(payload)
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const crearCompetencia = async (req, res, next) => {
  try {
    const payload = req.body;
    const respuesta = await evaluationService.createCompetency(payload)
    res.status(200).json({ message: "Ok", data: respuesta });
  } catch (error) {
    next(error);
  }
};

export const obtenerCompetencia = async (req, res, next) => {
  try {
    const respuesta = await Competencias.findAll({
      include: [{ model: Empresas, through: { attributes: [] } }],
    });
    res.status(200).json({ message: "Ok", data: respuesta });
  } catch (error) {
    next(error);
  }
};

export const competencyByEvaluation = async (req, res, next) => {
  try {
    const { idEvaluacion } = req.params
    const competencias = await evaluationService.getCompetencyByEvaluation(idEvaluacion)
    res.status(200).json({ message: "Ok", data: competencias });
  } catch (error) {
    next(error);
  }
}


export const asignarDescriptoresNivelCargo = async (req, res, next) => {
  try {
    const { idNivelCargo, descriptores } = req.body;
    // const respuesta = await CompetenciaCargo.create({idNivelCargo, idCompetencia})
    const resultados = await Promise.all(
      descriptores.map(async (idDescriptor) => {
        if (idNivelCargo && descriptores) {
          try {
            await DescriptoresNivelesCargo.destroy({ where: { idNivelCargo } });
            await DescriptoresNivelesCargo.create({
              idNivelCargo,
              idDescriptor,
            });
          } catch (error) {
            return {
              error: `Error al asignar las descriptores al nivel de cargo}`,
            };
          }
        } else {
          return { error: "Datos requeridos para la operación" };
        }
      })
    );
    res.status(201).json({ message: "Ok", resultados });
  } catch (error) {
    next(error);
  }
};
