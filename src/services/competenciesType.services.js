import CompetencyTypeRepository from "../repository/competenciesType.repository.js";

class CompetencyTypeService {
    async createTypeCompetency(payload) {
        const existingTypeCompetency = await CompetencyTypeRepository.findTypeCompetencyByName(payload.nombre);
        if (existingTypeCompetency) {
            throw new Error("A type of competency with this name already exists.");
        }
        const newTypeCompetency = await CompetencyTypeRepository.create(payload)
        return newTypeCompetency
    }
    async getAllTypesCompetencies() {
        const typeCompetencies = await CompetencyTypeRepository.getAll();
        return typeCompetencies;
    }
}

const competencyTypeService = new CompetencyTypeService();
export default competencyTypeService;