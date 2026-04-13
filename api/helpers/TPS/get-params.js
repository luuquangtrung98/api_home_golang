
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
var connectOraDb = require(path.resolve(__dirname, '../../business/connectOraDb.js'));

module.exports = {


  friendlyName: 'getParams',


  description: '',


  inputs: {
    OBJNAME: {
      type: 'string',
      required: true,
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'getParams inputs::::::', inputs)
      let { OBJNAME } = inputs


      let function_name = functionName.TPS.PRC_GET_API_INPUT

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          OBJNAME: OBJNAME,
        },
        isRefcursor: true
      })
      return exits.success(result);

    } catch (error) {
      sails.log.error(prefix + 'getParams Exception::::::', error)
      return exits.success([]);
    }
  }


};
