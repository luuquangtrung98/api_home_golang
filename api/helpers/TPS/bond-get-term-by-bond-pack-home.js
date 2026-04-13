var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Get term by bond pack home",

    description: "",

    inputs: {
        bond_code: {
            type: 'string',
            required: true,
        },
        customer_id: {
            type: 'string',
            required: true,
        },
        date: {
            type: 'string',
            required: true,
        },
        userBroker: {
            type: 'string',
            required: true,
        },
        type: {
            type: 'string',
            required: true,
        },
        term_type: {
            type: 'string',
            required: true,

        },
        term_id: {
            type: 'string',
            defaultsTo: '',

        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_USER, BOND_PARAM_CHANNEL } = sails.config.custom;
        let { bond_code,customer_id,date,userBroker,type,term_type,term_id } = inputs
        try {
            sails.log.info(prefix + "Get term by bond pack home inputs::::::", inputs);

            var accessToken = await DBService.getBondApiToken();

            if (!accessToken) {
                var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
                if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                    accessToken = resultAccessToken.DT;
                }
            }

            let dataRequest = {
                user: userBroker,
                channel: BOND_PARAM_CHANNEL,
                data: {
                    cmd: "GET_TERM_BY_BOND_PACK_HOME",
                    param: {
                        "C_BOND_PACK": bond_code,
                        "C_CUS_CODE": customer_id,
                        "C_DATE": date,
                        "C_ID_SALE": userBroker,
                        "C_TYPE": type,
                        "C_TERM_TYPE": term_type,
                        "C_TERM": term_id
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
            sails.log.warn(prefix +'Get term by bond pack home result ', result);
            return exits.success(result);
        } catch (error) {
            sails.log.error(prefix +'Get term by bond pack home exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
