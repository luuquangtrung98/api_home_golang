var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Get Sale Info HOME",

    description: "",

    inputs: {
        userBroker: {
            type: 'string',
            required: true,
        },
        csid: {
            type: 'string',
            required: false,
            defaultsTo: ""
        },
        departmentId: {
            type: 'string',
            required: false,
        },
        unitId: {
            type: 'string',
            required: false,
        },
        from: {
            type: 'string',
            required: false,
        },
        to: {
            type: 'string',
            required: false,
        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_CHANNEL_HOME } = sails.config.custom;
        let { userBroker, csid, departmentId, unitId, from, to } = inputs
        try {
            sails.log.info(prefix + "Get Sale info inputs::::::", inputs);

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
                    cmd: "GET_WA_HOME",
                    param: {
                        C_ID_CSKH: csid.toUpperCase(),
                        C_GROUP_SALE: departmentId,
                        C_WORK_UNIT: unitId,
                        FROM: from,
                        TO: to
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
            sails.log.warn(prefix + "Get Sale info result::::::", result);

            return exits.success(result);
        } catch (error) {
            sails.log.error('Call request get Sale Info api exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
