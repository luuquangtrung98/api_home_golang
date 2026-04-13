var prefix = "Helper TPS === ";
const request = require('request');

async function genResult(errCode, errMsg, data) {
    return { ERR_CODE: errCode, ERR_DESC: errMsg, DT: data };
}

module.exports = {
    friendlyName: "callPostRequestApiNoAuth",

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
            //sails.log.info(prefix + "callPostRequestApiNoAuth inputs::::::", url, data);

            await request({
                url: url,
                method: 'POST',
                gzip: true,
                timeout: REQUESTTIMEOUT,
                json: data,
                forever: REQUEST_KEEP_ALIVE,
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


                //sails.log.info('callPostRequestApiNoAuth result::::::', res.body);
                let restResult = await genResult(0, "Success", res.body.data);
                return exits.success(restResult);
            });

        } catch (error) {
            sails.log.error('callPostRequestApiNoAuth exception ::::', url, error);
            let resultException = await sails.helpers.formatExceptionError(error);
            return exits.success(resultException);
        }
        // All done.
    },
};
