var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Get Contract bond",

    description: "",

    inputs: {
        stockAccount: {
            type: 'string',
            required: true,
        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_USER, BOND_PARAM_CHANNEL } = sails.config.custom;
        let { stockAccount } = inputs
        try {
            sails.log.info(prefix + "Get Contract bond inputs::::::", inputs);
            let v_stockAccount = stockAccount || "";

            if (v_stockAccount.includes("048C")) {
                v_stockAccount = v_stockAccount.slice(-7);
            }

            sails.log.info(prefix + "Get Contract bond v_stockAccount::::::", v_stockAccount);
            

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
                    cmd: "GET_CONTRACT",
                    param: {
                        TKCK: v_stockAccount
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
            sails.log.warn(prefix + 'Get Contract bond result ', result);
            // convert result
            const new_data = result.DT.map(item => {
                return {
                    IDHOPDONG: item.IDHOPDONG,
                    SOHOPDONG: item.SOHOPDONG,
                    MATRAIPHIEU: (item.MATRAIPHIEUVSD.trim().length > 0 ? item.MATRAIPHIEUVSD : item.MATRAIPHIEU),
                    SOLUONG: item.SOLUONG,
                    TONGGIATRIDAUTU: item.TONGGIATRIDAUTU,
                    GIATRITHEOSOLUONGTRAI: item.GIATRITHEOSOLUONGTRAI,
                    MATRAIPHIEUVSD: item.MATRAIPHIEUVSD
                };
            });

            result.DT = new_data
            sails.log.warn(prefix + 'Get Contract bond new_data ', new_data);

            return exits.success(result);
        } catch (error) {
            sails.log.error(prefix + 'Call request get contract api exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
