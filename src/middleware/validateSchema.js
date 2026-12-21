export const validateRequest = (schema, property = "body") => {
    return (req, res, next) => {
        const result = schema.safeParse(req[property])
        if (!result.success) {
            return res.status(400).json({ error: "Validation failed", message: result.error.flatten() })
        }
        req[property] = result.data
        next()
    }
}

export const validateParams = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.params)
        if (!result.success) {
            return res.status(400).json({ error: "Validation failed", message: result.error.flatten() })
        }
        req.params = result.data
        next()
    }
}