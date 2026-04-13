var prefix = "Helper TPS === ";
const request = require('request');

async function genResult(errCode, errMsg, data) {
    return { ERR_CODE: errCode, ERR_DESC: errMsg, DT: data };
}

module.exports = {
    friendlyName: "Get Investors EMIR",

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
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { REQUESTTIMEOUT, REQUEST_KEEP_ALIVE } = sails.config.custom;
        let { url, token } = inputs
        try {
            sails.log.info(prefix + "callGetRequestAPI inputs::::::", url);
            await request({
                url: url,
                method: 'GET',
                gzip: true,
                timeout: REQUESTTIMEOUT,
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
                sails.log.warn('Call request api result::::::', res.statusCode);
                if (res.statusCode == 401) {
                    sails.log.error('Call request api err:::::: 401 - Unauthorized');
                    let restResult = await genResult(401, "Unauthorized", "");
                    return exits.success(restResult);
                }

                var resp = JSON.parse(res.body);
                sails.log.info('Call request get Investors api result::::::', resp.data);
                let restResult = await genResult(0, "Success", resp.data);
                return exits.success(restResult);
            });

        } catch (error) {
            sails.log.error('Call request get Investors api exception ::::', url, error);
            let resultException = await sails.helpers.formatExceptionError(error);
            return exits.success(resultException);
        }
        // All done.
    },
};
