import { CompetenciasNivelesCargo } from "../models/competencias.model.js";
import { NivelCargo } from "../models/usuarios.model.js";

class NivelesReporsitory {
    async getByCompetency(idCompetency) {
        return CompetenciasNivelesCargo.findAll({
            where: {
                idCompetencia: idCompetency
            }
        })
    }
    async create(payload) {
        return NivelCargo.create(payload)
    }
    async deleteAsociationByCompetency(payload) {
        return CompetenciasNivelesCargo.destroy({
            where: {
                idCompetencia: payload.idCompetencia,
                idNivelCargo: payload.niveles
            }
        })
    }
    async asociateCompetency(payload) {
        return CompetenciasNivelesCargo.bulkCreate(payload,{
            ignoreDuplicates: true
        })
    }
}

export default new NivelesReporsitory();