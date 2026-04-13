var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

async function genResult(errCode, errMsg, data) {
    return { ERR_CODE: errCode, ERR_DESC: errMsg, DT: data };
}

module.exports = {
    friendlyName: "bond-login-home",

    description: "",

    inputs: {
        username: {
            type: 'string',
            required: true,
        },
        password: {
            type: 'string',
            required: true,
        }
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_CHANNEL_HOME } = sails.config.custom;
        let { username, password } = inputs
        try {
            sails.log.info(prefix + "bond-login-home inputs::::::", inputs);

            var accessToken = await DBService.getBondApiToken();

            if (!accessToken) {
                var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
                if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                    accessToken = resultAccessToken.DT;
                }
            }

            let dataRequest = {
                user: username,
                channel: BOND_PARAM_CHANNEL_HOME,
                data: {
                    cmd: "GET_CUS_INFORMATION_HOME",
                    param: {
                        C_CUS_NAME: "",
                        C_CUS_GENDER: "",
                        C_ID_CSKH: "",
                        C_AUM_FROM: "",
                        C_AUM_TO: "",
                        C_BIRTHDAY: "",
                        FROM: "",
                        TO: ""
                    }
                }
            }

            let reqData = { url: BOND_API_ENDPOINT, token: accessToken, data: dataRequest };
            var result = await sails.helpers.tps.callPostRequestApi.with(reqData);
            sails.log.error('result login ::::', result.ERR_CODE);
            if (result.ERR_CODE == 401) {
                var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
                if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                    accessToken = resultAccessToken.DT;
                }
                reqData = { url: BOND_API_ENDPOINT, token: accessToken, data: dataRequest };
                result = await sails.helpers.tps.callPostRequestApi.with(reqData);
                if (result.ERR_CODE == -99)
                    result = await genResult(-1, "Login không thành công", "");

            } else if (result.ERR_CODE == -99) {
                result = await genResult(-1, "Login không thành công", "");
            } else {
                result = await genResult(0, "Login thành công", "");
            }

            sails.log.warn(prefix + 'bond-login-home result ::::', result);
            return exits.success(result);
        } catch (error) {
            sails.log.error(prefix + 'Call request bond-login-home api exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
