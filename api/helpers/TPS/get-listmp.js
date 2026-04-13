
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-listmp',


  description: '',


  inputs: {
    TRADEDATE_FROM: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    TRADEDATE_TO: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    CLIENTID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    STATUS: {
      type: 'string',
      required: false,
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
      sails.log.info(prefix + 'get-listMP inputs::::::', inputs)
      let { CLIENTID, PAGESIZE, PAGENUMBER, TRADEDATE_FROM, TRADEDATE_TO, STATUS } = inputs

      let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      let function_name = functionName.TPS.PRC_GET_LIST_MP

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          TRADEDATE_FROM: TRADEDATE_FROM ? TRADEDATE_FROM : '%',
          TRADEDATE_TO: TRADEDATE_TO ? TRADEDATE_TO : '%',
          CLIENTID: CLIENTID ? CLIENTID : "%",
          STATUS:STATUS?STATUS:"%",
          LIMIT: PAGESIZE ?PAGESIZE : 100,
          OFFSET: OFFSET ?OFFSET:0,
        },
        isRefcursor: true
      })

      // let result_build = {
      //   errorCode:result.ERR_CODE =="0" ?"OLS0000" :result.ERR_CODE,
      //   errorMessage:"",
      //   returnCode:0,
      //   totalCount:result.DT?result.DT.length:0,
      //   mvResult:result.ERR_DESC,
      //   mvOrderBeanList:result.DT?result.DT:[],
      // }
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'get-listMP Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
