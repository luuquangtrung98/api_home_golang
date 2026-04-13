
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-order-groupid',


  description: '',

  inputs: {

    ORDERID: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    PAGESIZE: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    PAGENUMBER: {
      type: 'string',
      required: false,
      //maxLength:2
    },

  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'get-order-groupid inputs::::::', inputs)
      let { ORDERID, PAGESIZE, PAGENUMBER} = inputs

      let function_name = functionName.TPS.GET_ORDER_GROUPID

      let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      var result = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          ORDERID: ORDERID ? ORDERID : "%",
          LIMIT: PAGESIZE ? PAGESIZE : 1000,
          OFFSET: OFFSET ? OFFSET : 0,
        },
        DATABASE:'FO',
        isRefcursor: true
      })

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'get-order-groupidException::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.  

  }
 

};
