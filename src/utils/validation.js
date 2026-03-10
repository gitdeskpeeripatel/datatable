export const validate = (fields, requiredFields) => {
    return requiredFields.reduce((err, key) => {
        const value = fields[key]?.toString().trim();
        if (!value) {
            err[key] = `${key} is required.`;
        }
        return err;
    }, {});
};