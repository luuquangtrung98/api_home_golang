var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Get Customer HOME",

    description: "",

    inputs: {
        userBroker: {
            type: 'string',
            required: true,
        },
        customerName: {
            type: 'string',
            required: false,
        },
        gender: {
            type: 'string',
            required: false,
        },
        csid: {
            type: 'string',
            required: false,
            defaultsTo:''
        },
        birthday: {
            type: 'string',
            required: false,
        },
        aumFrom: {
            type: 'string',
            required: false,
        },
        aumTo: {
            type: 'string',
            required: false,
        },
        TYPE_LCT: {
            type: 'ref',
            required: false,
        },
        DATE_FROM: {
            type: 'string',
            required: false,
        },
        DATE_TO: {
            type: 'string',
            required: false,
        },
        CUS_CODE: {
            type: 'string',
            required: false,
        },
        CARD_ID: {
            type: 'ref',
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
        let { userBroker, customerName, gender, csid, birthday, aumFrom, aumTo, from, to,TYPE_LCT,DATE_FROM,DATE_TO,CUS_CODE,CARD_ID } = inputs
        try {
            sails.log.info(prefix + "Get Customer list inputs::::::", inputs);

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
                    cmd: "GET_CUS_INFORMATION_HOME",
                    param: {
                        C_CUS_NAME: customerName,
                        C_CUS_GENDER: gender,
                        C_ID_CSKH: csid.toUpperCase(),
                        C_AUM_FROM: aumFrom,
                        C_AUM_TO: aumTo,
                        C_BIRTHDAY: birthday,
                        C_TYPE_LCT:TYPE_LCT?TYPE_LCT:"",
                        C_DATE_FROM:DATE_FROM,
                        C_DATE_TO:DATE_TO,
                        C_CUS_CODE:CUS_CODE,
                        C_CARD_ID:CARD_ID?CARD_ID:"",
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
            sails.log.warn(prefix + 'Get Customer list result ', result);

            return exits.success(result);
        } catch (error) {
            sails.log.error(prefix + 'Call request get Customer list api exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
