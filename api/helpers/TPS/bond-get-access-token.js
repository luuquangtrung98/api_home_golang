var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));
const request = require('request');

async function genResult(errCode, errMsg, data) {
    return { ERR_CODE: errCode, ERR_DESC: errMsg, DT: data };
}

module.exports = {
    friendlyName: "Get access token BOND",

    description: "",

    inputs: {},

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_API_USER, BOND_API_PASSWORD, REQUESTTIMEOUT, REQUEST_KEEP_ALIVE } = sails.config.custom;
        try {
            sails.log.info(prefix + "Get access token BOND start::::::");

            var url = BOND_API_ENDPOINT + "?username=" + BOND_API_USER + "&password=" + BOND_API_PASSWORD;
            sails.log.info(prefix + "url::::::" + url);
            await request({
                url: url,
                method: 'GET',
                gzip: true,
                timeout: REQUESTTIMEOUT,
                forever: REQUEST_KEEP_ALIVE,
            }, async function (err, res) {
                if (err) {
                    sails.log.error('Get access token BOND err::::::', url, err);
                    return "";
                }
                var resp = JSON.parse(res.body);

                sails.log.info('Get access token BOND result::::::', resp);
                if (resp.rc && resp.rc != 1) {
                    sails.log.error('Get access token BOND err::::::', url, err);
                    return "";
                }
                await DBService.setBondApiToken(resp.data[0]);
                let result = await genResult(0, "Success", resp.data[0]);
                return exits.success(result);
            });

        } catch (error) {
            sails.log.error('Get access token BOND exception ::::', url_api, error);
            return "";
        }
        // All done.
    },
};
