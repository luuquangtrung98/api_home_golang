var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Add bond extend home",

    description: "",

    inputs: {
        contract_id: {
            type: 'string',
            required: true,
        },
        policy_rate_id: {
            type: 'string',
            required: true,
        },
        userBroker: {
            type: 'string',
            required: true,
        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_CHANNEL_HOME } = sails.config.custom;
        let { contract_id,userBroker,policy_rate_id } = inputs
        try {
            sails.log.info(prefix + "Add bond extend home inputs::::::", inputs);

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
                    cmd: "ADD_BOND_EXTEND_HOME",
                    param: {
                        "C_ID":contract_id,
                        "C_ID_SALE": userBroker,
                        "PK_POLICY_RATE": policy_rate_id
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
            sails.log.warn(prefix + 'Add bond extend home result ', result);

            return exits.success(result);
        } catch (error) {
            sails.log.error(prefix + 'Add bond extend home exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
