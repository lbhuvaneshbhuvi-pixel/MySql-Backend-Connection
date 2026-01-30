const logger=(req, res, next) => {
    console.log(`${req.method} request made to ${req.url}`);
    next();
}

const validationstudent = (req, res, next) => {
    const { name, course } = req.body;
    if (!name && !course) {
        return res.status(400).json({ 
            message: "Validation Error: 'name' and 'course' are required fields." 
        });
    }
    if(!name) {
        return res.status(400).json({ 
            message: "Validation Error: 'name' is a required field." 
        });
    }
    if(!course) {
        return res.status(400).json({ 
            message: "Validation Error: 'course' is a required field." 
        });
    }

}

module.exports = { logger, validationstudent };