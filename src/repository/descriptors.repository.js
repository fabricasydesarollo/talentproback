import { Descriptores } from "../models/competencias.model.js";

class DescriptorRepository {
    async findDescriptorByDescription(descriptorName) {
        return await Descriptores.findOne({ where: { descripcion: descriptorName } });
    }
    async createDescriptor(descriptorData) {
        return await Descriptores.create(descriptorData);
    }
    async findAll() {
        return await Descriptores.findAll();
    }
    async findDescriptorsByCompetencyId(idCompetencia) {
        return await Descriptores.findAll({
            where: { idCompetencia },
        });
    }
}


export default new DescriptorRepository();