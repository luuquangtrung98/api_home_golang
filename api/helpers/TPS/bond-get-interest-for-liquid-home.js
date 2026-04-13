var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Get interest for liquid home",

    description: "",

    inputs: {
        app_id: {
            type: 'string',
        },
        due_date: {
            type: 'string',
        },
        userBroker: {
            type: 'string',
            required: true,
        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_USER, BOND_PARAM_CHANNEL } = sails.config.custom;
        let { userBroker, app_id, due_date } = inputs
        try {
            sails.log.info(prefix + "Get interest for liquid home inputs::::::", inputs);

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
                    cmd: "GET_INTEREST_FOR_LIQUID_HOME",
                    param: {
                        "user": userBroker.toUpperCase(),
                        "C_APP_ID": app_id,
                        "C_DUE_DATE": due_date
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
            sails.log.warn(prefix + 'Get interest for liquid home result ', result);
            return exits.success(result);
        } catch (error) {
            sails.log.error(prefix + 'Get interest for liquid home exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
