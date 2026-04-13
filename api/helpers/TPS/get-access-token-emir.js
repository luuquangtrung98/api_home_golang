var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));
const request = require('request');

async function genResult(errCode, errMsg, data) {
    return { ERR_CODE: errCode, ERR_DESC: errMsg, DT: data };
}

module.exports = {
    friendlyName: "Get access token EMIR",

    description: "",

    inputs: {},

    exits: {},
    fn: async function (inputs, exits) {
        let { EMIR, REQUESTTIMEOUT, REQUEST_KEEP_ALIVE } = sails.config.custom;
        try {
            sails.log.info(prefix + "Get access token EMIR start::::::");

            var url = EMIR.EMIR_ENDPOINT_API + "connect/token";

            await request({
                url: url,
                method: 'POST',
                gzip: true,
                timeout: REQUESTTIMEOUT,
                form: {
                    client_id: EMIR.EMIR_CLIENTID,
                    client_secret: EMIR.EMIR_CLIENT_SECRET,
                    grant_type: EMIR.EMIR_GRANT_TYPE,
                },
                forever: REQUEST_KEEP_ALIVE
            }, async function (err, res) {
                if (err) {
                    sails.log.error('Call request api err::::::', url, err);
                    return "";
                }
                var resp = JSON.parse(res.body);

                // sails.log.info('Call request api result::::::', resp.access_token);
                await DBService.setEmirToken(resp.access_token);
                let result = await genResult(0, "Success", resp.access_token);
                return exits.success(result);
            });

        } catch (error) {
            sails.log.error('Call request api exception ::::', url_api, error);
            return "";
        }
        // All done.
    },
};
