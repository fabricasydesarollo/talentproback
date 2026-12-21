import evaluationCompetencyRepository from "../repository/competencies.repository.js"

class EvaluationService {
    async assignCompetencies(payload) {
        const currentCompetencies = await evaluationCompetencyRepository.findByEvaluation(
            payload.idEvaluacion
        )

        const currentCompetenciesIds = currentCompetencies.map(competency => competency.idCompetencia)

        const competenciesToAdd = payload.competencias.filter(id => !currentCompetenciesIds.includes(id))

        const competenciesToDelete = currentCompetenciesIds.filter(id => !payload.competencias.includes(id))

        if (competenciesToDelete.length > 0) {
            await evaluationCompetencyRepository.deleteMany(payload.idEvaluacion, competenciesToDelete)
        }

        if (competenciesToAdd.length > 0) {
            const recordsToCreate = competenciesToAdd.map(id => ({
                idEvaluacion: payload.idEvaluacion,
                idCompetencia: id
            }))
            await evaluationCompetencyRepository.createMany(recordsToCreate)
        }

        return {
            message: "Competencies synchronized successfully.",
        }
    }
    async createCompetency(payload) {
        const existingCompetency = await evaluationCompetencyRepository.findCompetencyByName(payload.nombre);
        if (existingCompetency) {
            throw new Error("A competency with this name already exists.");
        }
        const newCompetency = await evaluationCompetencyRepository.createCompetency(payload)

        if (payload.idEvaluacion) {
            await evaluationCompetencyRepository.asociateCompetencyWithEvaluation(payload.idEvaluacion, newCompetency.idCompetencia)
        }

        return newCompetency
    }
    async asociateCompetencyWithBusiness(payload) {
        const currentBusiness = await evaluationCompetencyRepository.getCompetencyWithBusiness(payload)
        // Empresas que debemos eliminar
        const businessToDelete = currentBusiness.filter(
            item => !payload.empresas.includes(item.idEmpresa)
        );

        // Empresas que debemos agregar
        const businessToAdd = payload.empresas.filter(
            idEmpresa => !currentBusiness.some(
                item => item.idEmpresa === idEmpresa
            )
        );
        const businessToAddCreate = businessToAdd.map(idEmpresa => ({
            idEmpresa: idEmpresa,
            idCompetencia: payload.idCompetencia
        }))
        if (businessToDelete.length > 0) {
            const dataDelete = {
                idCompetencia: payload.idCompetencia,
                empresas: businessToDelete.map(item => item.idEmpresa)
            }
            await evaluationCompetencyRepository.deleteCompetencyWithBusiness(dataDelete)
        }
        if (businessToAddCreate.length > 0) {
            await evaluationCompetencyRepository.asociateCompetencyWithBusiness(businessToAddCreate)
        }
        return businessToAddCreate
    }

    async getCompetencyByEvaluation(payload) {
        return evaluationCompetencyRepository.findByEvaluation(payload)
    }
}
const evaluationService = new EvaluationService()
export default evaluationService;