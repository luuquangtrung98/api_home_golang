var prefix = "Helper TPS === ";
const request = require('request');
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

async function genResult(errCode, errMsg, data) {
    return { ERR_CODE: errCode, ERR_DESC: errMsg, DT: data };
}

async function callRequestAPI(url, accessToken, REQUESTTIMEOUT, REQUEST_KEEP_ALIVE) {
    sails.log.info(prefix + "callRequestAPI inputs::::::", url, " - accessToken: ", accessToken);
    await request({
        url: url,
        method: 'GET',
        gzip: true,
        timeout: REQUESTTIMEOUT,
        forever: REQUEST_KEEP_ALIVE,
        auth: {
            bearer: accessToken
        }
    }, async function (err, res) {
        if (err) {
            sails.log.error('Call request api err::::::', url, err);
            let resultException = await sails.helpers.formatExceptionError(err)
            return resultException;
        }
        sails.log.warn('Call request api result::::::', res);
        if (res.statusCode == 401) {
            let restResult = await genResult(401, "Unauthorized", "");
            return restResult;
        }

        var resp = JSON.parse(res.body);
        sails.log.info('Call request get Investors api result::::::', resp.data);
        let restResult = await genResult(0, "Success", resp.data);
        return restResult;
    });
}

module.exports = {
    friendlyName: "Get Investors EMIR",

    description: "",

    inputs: {
        stockAccount: {
            type: 'string',
            required: true,
        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { EMIR, REQUESTTIMEOUT, REQUEST_KEEP_ALIVE } = sails.config.custom;
        let { stockAccount } = inputs
        try {
            sails.log.info(prefix + "Get Investors EMIR inputs::::::", inputs);

            var accessToken = await DBService.getEmirToken();
            if (!accessToken) {
                var resultAccessToken = await sails.helpers.tps.getAccessTokenEmir();
                if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                    accessToken = resultAccessToken.DT;
                }
            }

            var url = EMIR.EMIR_ENDPOINT_API + "api/shared/investor-shared/tps/identification/" + stockAccount;

            let reqData = { url: url, token: accessToken };
            var result = await sails.helpers.tps.callGetRequestApi.with(reqData);
            console.log("result: ", result);
            if (result.ERR_CODE == 401) {
                var resultAccessToken = await sails.helpers.tps.getAccessTokenEmir();
                if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                    accessToken = resultAccessToken.DT;
                }
                reqData = { url: url, token: accessToken };
                result = await sails.helpers.tps.callGetRequestApi.with(reqData);
            }

            return exits.success(result);
        } catch (error) {
            sails.log.error('Call request get Investors api exception ::::', url, error);
            let resultException = await sails.helpers.formatExceptionError(error);
            return exits.success(resultException);
        }
        // All done.
    },
};
