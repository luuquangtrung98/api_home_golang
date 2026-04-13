var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Get Order Detail Home",

    description: "",

    inputs: {
        userBroker: {
            type: 'string',
            required: true,
        },
        appenixId: {
            type: 'string',
            required: false,
        },
        orderId: {
            type: 'string',
            required: true,
        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_CHANNEL_HOME } = sails.config.custom;
        let { userBroker, appenixId, orderId } = inputs
        try {
            sails.log.info(prefix + "Get Order Detail Home inputs::::::", inputs);

            var accessToken = await DBService.getBondApiToken();

            if (!accessToken) {
                var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
                if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                    accessToken = resultAccessToken.DT;
                }
            }

            let dataRequest = {
                user: userBroker,
                channel: BOND_PARAM_CHANNEL_HOME,
                data: {
                    cmd: "GET_ORDER_DETAIL_HOME",
                    param: {
                        C_APPENIX_ID: appenixId,
                        C_ORDER_ID: orderId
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
            sails.log.warn(prefix + 'Get Order Detail Home result ::::', result);

            return exits.success(result);
        } catch (error) {
            sails.log.error(prefix + 'Call request get Order Detail Home api exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
