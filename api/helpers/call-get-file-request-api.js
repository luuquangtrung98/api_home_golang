var prefix = "Helper TPS === ";
const request = require('request');

async function genResult(errCode, errMsg, data) {
    return { ERR_CODE: errCode, ERR_DESC: errMsg, DT: data };
}

module.exports = {
    friendlyName: "Call POST Request API",

    description: "",

    inputs: {
        url: {
            type: 'string',
            required: true,
        },
        token: {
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
            sails.log.info(prefix + "callPOSTRequestAPI inputs::::::", url, data);
            await request({
                url: url,
                method: 'POST',
                gzip: true,
                timeout: REQUESTTIMEOUT,
                json: data,
                forever: REQUEST_KEEP_ALIVE,
                auth: {
                    bearer: token
                }
            }, async function (err, res) {
                if (err) {
                    sails.log.error('Call request api err::::::', url, err);
                    let resultException = await sails.helpers.formatExceptionError(err)
                    return exits.success(resultException);
                }
                sails.log.warn('Call request api result::::::', res);
                if (res.statusCode == 401) {
                    sails.log.error('Call request api err:::::: 401 - Unauthorized');
                    let restResult = await genResult(401, "Unauthorized", "");
                    return exits.success(restResult);
                }


                sails.log.info('Call POST request api result::::::', res.body);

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
