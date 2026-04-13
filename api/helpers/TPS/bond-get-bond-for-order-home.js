var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Get bond for order home",

    description: "",

    inputs: {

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
        bussiness_type: {
            type: 'string',
            defaultsTo: '',

        },
        transfer_date: {
            type: 'string',
            defaultsTo: '',

        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_CHANNEL_HOME } = sails.config.custom;
        let { customer_id,date,userBroker,type,term_type,term_id,bussiness_type,transfer_date } = inputs
        try {
            sails.log.info(prefix + "Get bond for order home inputs::::::", inputs);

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
                    cmd: "GET_BOND_FOR_ORDER_HOME",
                    param: {
                        "C_CUS_CODE": customer_id,
                        "C_DATE": date,         // Ngày nộp tiền
                        "C_TRANSFER_DATE": transfer_date,// Ngày nhận CN
                        "C_ID_SALE": userBroker.toUpperCase(),
                        "C_TYPE": type,             // GiaHan | LapMoi | TaiDauTu
                        "C_TERM_TYPE": term_type,      // Danh sách từ "GET_SYS_PARAM - TERM TYPE" [OPTION]
                        "C_BUSSINESS_TYPE": bussiness_type,    // Danh sách từ "GET_SYS_PARAM - BUSINESS"  [OPTION]
                        "C_TERM": term_id               // Danh sách từ "GET_SYS_PARAM - TERM"      [OPTION]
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
            sails.log.warn(prefix + 'Get bond for order home result ', result);

            return exits.success(result);
        } catch (error) {
            sails.log.error(prefix + 'Get bond for order home exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
