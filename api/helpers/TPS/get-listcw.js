
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-listcw',


  description: '',


  inputs: {
    STARTDATE_BUY: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    ENDDATE_BUY: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    CW_CODE: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    CW_STATUS: {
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
      sails.log.info(prefix + 'get-listcw inputs::::::', inputs)
      let { CW_CODE, PAGESIZE, PAGENUMBER, STARTDATE_BUY, ENDDATE_BUY, CW_STATUS } = inputs

      let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      let function_name = functionName.TPS.PRC_GET_LIST_CW

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          STARTDATE_BUY: STARTDATE_BUY ? STARTDATE_BUY : '%',
          ENDDATE_BUY: ENDDATE_BUY ? ENDDATE_BUY : '%',
          CW_CODE: CW_CODE ? CW_CODE : "%",
          CW_STATUS:CW_STATUS?CW_STATUS:"%",
          LIMIT: PAGESIZE ?PAGESIZE : 100,
          OFFSET: OFFSET ?OFFSET:0,
        },
        isRefcursor: true
      })
      // sails.log.error("result.DT: ", result.DT)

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
      sails.log.error(prefix + 'get-listcw Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
