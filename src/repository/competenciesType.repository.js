import { TipoCompetencia } from "../models/competencias.model.js";

class CompetencyTypeRepository {
    async getAll() {
        return TipoCompetencia.findAll();
    }
    async findTypeCompetencyByName(nombre) {
        return TipoCompetencia.findOne({ where: { nombre } });
    }
    async create(payload) {
        const newTypeCompetency = await TipoCompetencia.create(payload);
        return newTypeCompetency;
    }
}

export default new CompetencyTypeRepository();