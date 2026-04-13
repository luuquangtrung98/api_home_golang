
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));


module.exports = {


  friendlyName: 'tps-load-api-cmdcode',


  description: '',


  inputs: {

  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info('tps-load-api-cmdcode::::::')

      await sails.helpers.bps.loadAllFocmdcode();
      return exits.success([]);
    } catch (error) {
      sails.log.error(prefix + 'tps-mpcontract Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
