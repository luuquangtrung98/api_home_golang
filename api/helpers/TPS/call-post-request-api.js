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
            required: false,
        },
        data: {
            type: "json",
            required: true,
        }
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { REQUESTTIMEOUT, REQUEST_KEEP_ALIVE } = sails.config.custom;
        let { url, token, data, isauth } = inputs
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


                sails.log.warn('Call POST request api result::::::', res.body);

                if (res.body.rc != 1) {
                    sails.log.error('Call request api err::::::', res.body.rs);
                    let restResult = await genResult(res.body.rc, res.body.rs, "");
                    return exits.success(restResult);
                }

                let restResult = await genResult(0, "Success", res.body.data);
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
