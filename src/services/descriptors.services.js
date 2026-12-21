import descriptorRepository from "../repository/descriptors.repository.js";

class DescriptorService {
    async createDescriptor(descriptorData) {

        const existingDescriptor = await descriptorRepository.findDescriptorByDescription(descriptorData.descripcion);
        if (existingDescriptor) {
            throw new Error("A descriptor with this description already exists.");
        }
        const newDescriptor = await descriptorRepository.createDescriptor(descriptorData);
        return newDescriptor;
    }
    async findAll() {
        const descriptors = await descriptorRepository.findAll();
        return descriptors;
    }
    async findDescriptorsByCompetencyId(idCompetencia) {
        const descriptors = await descriptorRepository.findDescriptorsByCompetencyId(idCompetencia);
        return descriptors;
    }
}

export default new DescriptorService();