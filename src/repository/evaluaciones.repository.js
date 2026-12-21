import { Evaluaciones } from "../models/evaluaciones.model.js";

class EvaluationsRepository {
    async getAll() {
        const response = await Evaluaciones.findAll()
        return response;
    }
    async create(payload) {
        const response = await Evaluaciones.create(payload);
        return response;
    }
    async update(payload) {
        const response = await Evaluaciones.update(payload, { where: { idEvaluacion: payload.idEvaluacion } });
        return response;
    }
}


export default new EvaluationsRepository();