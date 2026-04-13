
var prefix = 'Helper BPSSOAP === '
module.exports = {


    friendlyName: 'Call BPS SOAP Server',


    description: '',


    inputs: {
        funckey: {
            type: 'string',
            required: true
        },
        bindVar: {
            type: 'json',
            required: true
        },
        method: {
            type: 'string',
            required: false,
            defaultsTo: 'callExecFunction'
        },

    },


    exits: {

    },
    fn: async function (inputs, exits) {
        try {
            sails.log.info(prefix + 'Call BPS Server inputs::::::', inputs)
            let { funckey, bindVar, method } = inputs
            var result = await sails.helpers.bpssoap[method](funckey, bindVar);
            sails.log.info(prefix + 'Call BPS Server result::::::', result)
            return exits.success(result);

        } catch (error) {
            sails.log.error(prefix + 'Call BPS Server exception::::::', error)
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.

    }


};
