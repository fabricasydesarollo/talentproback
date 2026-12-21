import nivelesServices from "../services/niveles.services.js"

export const getNivelCargoByCompetency = async (req, res, next) => {
    try {
        const { idCompetencia } = req.params
        const nivel = await nivelesServices.getByCompetency(idCompetencia)
        res.status(200).json({ message: 'Ok', data: nivel })
    } catch (error) {
        next(error)
    }
}

export const createNivelCargo = async (req, res, next) => {
    try {
        const payload = req.body
        const nivel = await nivelesServices.create(payload)
        res.status(200).json({ message: 'Ok', data: nivel })
    } catch (error) {
        next(error)
    }
}


export const asignNivelesCompetency = async (req, res, next) => {
  try {
    const payload = req.body;
    const resultados = await nivelesServices.asociateCompetency(payload)
    res.status(201).json({ message: "Ok", resultados });
  } catch (error) {
    next(error);
  }
};
