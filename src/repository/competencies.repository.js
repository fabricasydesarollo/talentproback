import { Op } from "sequelize";
import { Competencias, CompetenciasEmpresas, EvaluacionCompetencias } from "../models/competencias.model.js";

class EvaluationCompetencyRepository {
    async findByEvaluation(idEvaluation) {
        return EvaluacionCompetencias.findAll({
            where: { idEvaluacion: idEvaluation }
        })
    }

    async deleteMany(idEvaluation, competencyIds) {
        return EvaluacionCompetencias.destroy({
            where: {
                idEvaluacion: idEvaluation,
                idCompetencia: {
                    [Op.in]: competencyIds
                }
            }
        })
    }
    async create(data) {
        return EvaluacionCompetencias.create(data);
    }

    async createMany(records) {
        return EvaluacionCompetencias.bulkCreate(records)
    }
    async createCompetency(payload) {
        const newCompetency = await Competencias.create(payload)
        return newCompetency
    }
    async findCompetencyByName(name) {
        const competency = await Competencias.findOne({ where: { nombre: name } });
        return competency;
    }
    async asociateCompetencyWithEvaluation(idEvaluation, idCompetency) {
        return EvaluacionCompetencias.create({ idEvaluacion: idEvaluation, idCompetencia: idCompetency });
    }
    async asociateCompetencyWithBusiness(payload) {
        return CompetenciasEmpresas.bulkCreate(payload, {
            ignoreDuplicates: true
        })
    }
    async deleteCompetencyWithBusiness(payload) {
        await CompetenciasEmpresas.destroy({
            where: {
                idCompetencia: payload.idCompetencia,
                idEmpresa: payload.empresas
            }
        })
    }
    async getCompetencyWithBusiness(payload) {
        return CompetenciasEmpresas.findAll({
            where: {
                idCompetencia: payload.idCompetencia
            }
        })
    }
}

export default new EvaluationCompetencyRepository();