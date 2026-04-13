
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {
  friendlyName: 'get-list-promotion',
  description: '',
  inputs: {
    CLIENTID: {
      type: 'string',
      required: true,
      minLength: 10
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'get-list-promotion inputs::::::', inputs)
      let { CLIENTID } = inputs

      let function_name = functionName.TPS.PRC_GET_LIST_PROMOTION

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          CLIENTID: CLIENTID,
          TLID: 'USERONLINE'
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
      sails.log.error(prefix + 'get-list-promotion Exception::::::', error)
      return exits.success([]);
    }
    // All done.
  }
};
