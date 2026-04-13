
var prefix = 'Helper BPSDB2 === '
module.exports = {


    friendlyName: 'Call BPS DB2 Server',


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
        DATABASE: {
            type: 'string',
            required: false
        }

    },


    exits: {

    },
    fn: async function (inputs, exits) {
        try {
            sails.log.info(prefix + 'Call BPS Server inputs::::::', inputs)
            let { funckey, bindVar,DATABASE } = inputs
            var result = await sails.helpers.bpsdb2.callExecQuery(funckey, bindVar,DATABASE?DATABASE:'FO');
            //sails.log.info(prefix + 'Call BPS Server result::::::', result)
            return exits.success(result);

        } catch (error) {
            sails.log.error(prefix + 'Call BPS Server exception::::::', error)
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.

    }


};
