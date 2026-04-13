var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Change operator password",

    description: "",

    inputs: {
        operatorID: {
            type: 'string',
            required: true,
        },
        password: {
            type: 'string',
            required: true,
        },
        newPassword: {
            type: 'string',
            required: true,
        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { URL_API_TTL, SESSION_API_TTL } = sails.config.custom;
        let { operatorID, password, newPassword } = inputs;
        try {
            sails.log.info(prefix + "Change operator password inputs::::::", inputs);
            let requestToken = {
                operatorID: operatorID,
                password: password,
                channelID: SESSION_API_TTL.channelID
            }
            var resultToken = await sails.helpers.ttl.setLoginSession.with(requestToken);
            sails.log.warn(prefix + "Change operator password resultToken::::::", resultToken.mainResult.token);
            let token = resultToken.mainResult.token;

            let dataRequest = {
                operatorID: operatorID,
                token: token,
                password: password,
                newPassword: newPassword
            }

            let url = URL_API_TTL + "/services/eqt/changeOperatorPassword?operatorID=" + operatorID
                + "&token=" + token + "&password=" + password + "&newPassword=" + newPassword;
            let reqData = { url: url, data: dataRequest };
            var result = await sails.helpers.ttl.doChangeOperatorPassword.with(reqData);
            sails.log.warn(prefix + "Change operator password result::::::", result);


            return exits.success(result);
        } catch (error) {
            sails.log.error('Change operator password api exception ::::', SESSION_API_TTL, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
