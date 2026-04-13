var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));

module.exports = {
    friendlyName: "Get Status Config BOND",

    description: "",

    inputs: {},

    exits: {},
    fn: async function (inputs, exits) {
        try {
            sails.log.info(prefix + "Get Status Config BOND inputs::::::", inputs);

            let function_name = functionName.TPS.GET_BOND_CONFIG_STATUS
            sails.log.info(prefix + "function_name::::::", function_name);

            var result = await sails.helpers.bps.callBpsServer.with({
                funckey: function_name,
                bindVar: {},
                isRefcursor: true
            })
            sails.log.warn(prefix + 'Get Status Config BOND result::::::', result)

            return exits.success(result);
        } catch (error) {
            sails.log.error('Call request Get Status Config BOND api exception ::::', error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
