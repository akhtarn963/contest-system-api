const excludeFields = (object, fields = []) => {

    const clonedObject = { ...object };

    fields.forEach(field => {
        delete clonedObject[field];
    });

    return clonedObject;

};

module.exports = excludeFields;