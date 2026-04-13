var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Get Contract Detail",

    description: "",

    inputs: {
        contractid: {
            type: 'string',
            required: true,
        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_USER, BOND_PARAM_CHANNEL, WEBVIEWER_URL } = sails.config.custom;
        let { contractid } = inputs
        try {
            sails.log.info(prefix + "Get Contract detail inputs::::::", inputs);

            var accessToken = await DBService.getBondApiToken();

            if (!accessToken) {
                var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
                if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                    accessToken = resultAccessToken.DT;
                }
            }

            let dataRequest = {
                user: BOND_PARAM_USER,
                channel: BOND_PARAM_CHANNEL,
                data: {
                    cmd: "GET_CONTRACT_DETAIL",
                    param: {
                        CONTRACT_ID: contractid
                    }
                }
            }

            let reqData = { url: BOND_API_ENDPOINT, token: accessToken, data: dataRequest };
            var result = await sails.helpers.tps.callPostRequestApi.with(reqData);
            if (result.ERR_CODE == 401) {
                var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
                if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                    accessToken = resultAccessToken.DT;
                }
                reqData = { url: BOND_API_ENDPOINT, token: accessToken, data: dataRequest };
                result = await sails.helpers.tps.callPostRequestApi.with(reqData);
            }
            // let newResult;
            if (result.DT.length > 0) {
                result.DT[0].URLHOPDONGKYSO = WEBVIEWER_URL + contractid;
            }
            sails.log.warn(prefix + 'Get contract detail result ', result);
            return exits.success(result);
        } catch (error) {
            sails.log.error(prefix + 'Call request get contract detail api exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
