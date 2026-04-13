
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-account-info',


  description: '',


  inputs: {
    CLIENTID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
     SUBACCOUNTID: {
       type: 'string',
       required: false,
       //maxLength:2
     },
    FULLNAME: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    OPERATOR: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    AEID: {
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
      sails.log.info(prefix + 'get-account-info inputs::::::', inputs)
      let { CLIENTID, PAGESIZE, PAGENUMBER, SUBACCOUNTID, FULLNAME, OPERATOR, AEID } = inputs

      let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      let function_name = functionName.TPS.GET_ACCOUNT_INFO

      // var result = await sails.helpers.bps.callBpsServer.with({
      //   funckey: function_name,
      //   bindVar: {
      //     CLIENTID: CLIENTID ? CLIENTID : '%',
      //     // SUBACCOUNTID: SUBACCOUNTID ? SUBACCOUNTID : '%',
      //     FULLNAME: FULLNAME ? FULLNAME : "%",
      //     // OPERATOR: LIST_OPERATORID_IN ,
      //     OPERATOR:OPERATOR ?OPERATOR:"%",
      //     LIMIT: PAGESIZE ? PAGESIZE : 100,
      //     OFFSET: OFFSET ? OFFSET : 0,
      //   },
      //   DATABASE: 'BO',
      // })

      var result_fss = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          CLIENTID: CLIENTID ? CLIENTID : '%',
           SUBACCOUNTID: SUBACCOUNTID ? SUBACCOUNTID : '%',
           FULLNAME: FULLNAME ? FULLNAME : "%",
           // OPERATOR: LIST_OPERATORID_IN ,
           OPERATOR:OPERATOR ?OPERATOR:"%",
           AEID:AEID ?AEID:"%",
           LIMIT: PAGESIZE ? PAGESIZE : 100,
           OFFSET: OFFSET ? OFFSET : 0,
        },
        isRefcursor: true,
        DBNAME:"ORA_FSS",
        EXCUTE_TYPE:"SQL"
      })

      return exits.success(result_fss);
    } catch (error) {
      sails.log.error(prefix + 'get-account-info Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }

  
};
