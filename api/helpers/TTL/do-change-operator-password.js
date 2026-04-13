var prefix = "Helper TPS === ";
const request = require('request');

async function genResult(errCode, errMsg, data) {
    return { ERR_CODE: errCode, ERR_DESC: errMsg, DT: data };
}

module.exports = {
    friendlyName: "Change Operator password API",

    description: "",

    inputs: {
        url: {
            type: 'string',
            required: true,
        },
        data: {
            type: "ref",
            required: true,
        }
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { REQUESTTIMEOUT, REQUEST_KEEP_ALIVE } = sails.config.custom;
        let { url, token, data } = inputs
        try {
            sails.log.info(prefix + "Change Operator password API inputs::::::", url, data);
            await request({
                url: url,
                method: 'GET',
                gzip: true,
                timeout: REQUESTTIMEOUT,
                forever: REQUEST_KEEP_ALIVE,
            }, async function (err, res) {
                if (err) {
                    sails.log.error('Call request api err::::::', url, err);
                    let resultException = await sails.helpers.formatExceptionError(err)
                    return exits.success(resultException);
                }
                sails.log.warn('Call request api result::::::', res);

                let restResult = await genResult(0, "Success", res.body);
                return exits.success(restResult);
            });

        } catch (error) {
            sails.log.error('Call POST request api exception ::::', url, error);
            let resultException = await sails.helpers.formatExceptionError(error);
            return exits.success(resultException);
        }
        // All done.
    },
};
