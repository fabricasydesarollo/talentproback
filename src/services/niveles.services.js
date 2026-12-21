import nivelesRepository from "../repository/niveles.repository.js";

class NivelesService {
    async getByCompetency(idCompetencia) {
        return nivelesRepository.getByCompetency(idCompetencia)
    }
    async create(payload) {
        return nivelesRepository.create(payload)
    }
    async asociateCompetency(payload) {
        const currentRelations = await nivelesRepository.getByCompetency(payload.idCompetencia)

        const relationsToDetele = currentRelations.filter(item =>
            !payload.niveles.includes(item.idNivelCargo)
        )

        const relationsToAdd = payload.niveles.filter(nivel =>
            !currentRelations.some(item => item.idCompetencia === nivel.idNivelCargo)
        )

        if (relationsToDetele) {
            await nivelesRepository.deleteAsociationByCompetency({
                idCompetencia: payload.idCompetencia,
                niveles: relationsToDetele
            })
        }

        const relations = relationsToAdd.map(item => ({
            idCompetencia: payload.idCompetencia,
            idNivelCargo: item
        }))

        if (relations.length > 0) {
            await nivelesRepository.asociateCompetency(relations)
        }
        
        return relations
    }
}

export default new NivelesService();