
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-deferror',


  description: '',

  inputs: {

    ERRNUM: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {

      let {  ERRNUM } = inputs


      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: "GET_DEFERROR",
        bindVar: {
          ERRNUM: ERRNUM,
        },
        isRefcursor: false,
        isMultipleOUT:"Y"
      })
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'get-deferror Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.  

  }
 

};
