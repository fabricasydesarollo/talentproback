import descriptorsServices from "../services/descriptors.services.js";


export const crearDescriptor = async (req, res, next) => {
  try {
    const payload = req.body;
    const respuesta = await descriptorsServices.createDescriptor(payload);
    res.status(200).json({ message: "Ok", data: respuesta });
  } catch (error) {
    next(error);
  }
};

export const obtenerDescriptores = async (req, res, next) => {
  try {
    const respuesta = await descriptorsServices.findAll();
    res.status(200).json({ message: "Ok", descriptores: respuesta });
  } catch (error) {
    next(error);
  }
};

export const obtenerDescriptor = async (req, res, next) => {
  try {
    const { idCompetencia } = req.params;
    const respuesta = await descriptorsServices.findDescriptorsByCompetencyId(idCompetencia);
    res.status(200).json({ message: "Ok", descriptores: respuesta });
  } catch (error) {
    next(error);
  }
};