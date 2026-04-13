var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Get Order Home",

    description: "",

    inputs: {
        userBroker: {
            type: 'string',
            required: true,
        },
        customerName: {
            type: 'string',
            required: false,
            allowNull: true
        },
        contractNo: {
            type: 'string',
            required: false,
            allowNull: true
        },
        contractType: {
            type: 'string',
            required: false,
            allowNull: true
        },
        term: {
            type: 'string',
            required: false,
            allowNull: true
        },
        bondcode: {
            type: 'string',
            required: false,
            allowNull: true
        },
        csid: {
            type: 'string',
            required: false,
            allowNull: true,
            defaultsTo: ""

        },
        CASH_REMAIN_FROM: {
            type: 'string',
            required: false,
            allowNull: true
        },
        CASH_REMAIN_TO: {
            type: 'string',
            required: false,
            allowNull: true
        },
        status: {
            type: 'string',
            required: false,
            allowNull: true
        },
        contractDateFrom: {
            type: 'string',
            required: false,
            allowNull: true
        },
        contractDateTo: {
            type: 'string',
            required: false,
            allowNull: true
        },
        dueDateFrom: {
            type: 'string',
            required: false,
            allowNull: true
        },
        dueDateTo: {
            type: 'string',
            required: false,
            allowNull: true
        },
        CUS_CODE: {
            type: 'string',
            required: false,
            allowNull: true
        },
        ECONTRACT: {
            type: 'string',
            required: false,
            allowNull: true
        },
        from: {
            type: 'string',
            required: false,
            allowNull: true
        },
        to: {
            type: 'string',
            required: false,
            allowNull: true
        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_CHANNEL_HOME } = sails.config.custom;
        let { userBroker, customerName, contractNo, contractType, term, bondcode, csid, CASH_REMAIN_FROM, CASH_REMAIN_TO,
            status, contractDateFrom, contractDateTo, dueDateFrom, dueDateTo, from, to, CUS_CODE, ECONTRACT } = inputs
        try {
            sails.log.info(prefix + "Get Orders inputs::::::", inputs);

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
                    cmd: "GET_ORDER_HOME",
                    param: {
                        C_ACCOUNT: customerName ? customerName : "",
                        C_CUS_CODE: CUS_CODE ? CUS_CODE : "",
                        C_ORDER_NO: contractNo ? contractNo : "",
                        C_ID_CSKH: csid ? csid.toUpperCase() : "",
                        C_BOND_CODE: bondcode ? bondcode : "",
                        C_CONTRACT_TYPE: contractType ? contractType : "",
                        C_TERM: term ? term : "",
                        C_CASH_REMAIN_FROM: CASH_REMAIN_FROM ? CASH_REMAIN_FROM : "",
                        C_CASH_REMAIN_TO: CASH_REMAIN_TO ? CASH_REMAIN_TO : "",
                        C_DATE_CONTRACT_FROM: contractDateFrom ? contractDateFrom : "",
                        C_DATE_CONTRACT_TO: contractDateTo ? contractDateTo : "",
                        C_DUE_DATE_FROM: dueDateFrom ? dueDateFrom : "",
                        C_DUE_DATE_TO: dueDateTo ? dueDateTo : "",
                        C_STATUS: status ? status : "",
                        C_ECONTRACT: ECONTRACT ? ECONTRACT : "",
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
            sails.log.warn(prefix + 'Get Orders result ::::', result);

            return exits.success(result);
        } catch (error) {
            sails.log.error('Call request get Orders api exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
