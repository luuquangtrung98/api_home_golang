
var prefix = 'Helper TPS === '
var path = require('path')
var moment = require('moment')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-Psbmargincontract',


  description: '',


  inputs: {
    FROMDATE: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    TODATE: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    CLIENTID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    SUBACCOUNT: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    CLIENTTYPE: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    OPERATOR: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    DEPARTMENTID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    BRANCHID: {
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
      sails.log.info(prefix + 'get-Psbmargincontract inputs::::::', inputs)
      let { PAGESIZE, PAGENUMBER, FROMDATE, TODATE, CLIENTTYPE, OPERATOR, DEPARTMENTID, BRANCHID ,CLIENTID,SUBACCOUNT} = inputs


      let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      let function_name = functionName.TPS.GET_PSBMARGINCONTRACT
      let v_subaccount = ''
      if (SUBACCOUNT == '%' || SUBACCOUNT =='ALL'){
        v_subaccount = '%'
      }
      else{
        v_subaccount =SUBACCOUNT
      }
      var result_fss = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          FROMDATE: FROMDATE ? FROMDATE : '01/01/2000',
          TODATE: TODATE ? TODATE : moment(moment(), "YYYY-MM-DD").format('DD/MM/YYYY'),
          CLIENTID: CLIENTID ? CLIENTID : '%',
          SUBACCOUNT: v_subaccount,
          CLIENTTYPE: CLIENTTYPE ? CLIENTTYPE : '%',
          OPERATOR: OPERATOR ? OPERATOR : '%',
          DEPARTMENTID: DEPARTMENTID ? DEPARTMENTID : "%",
          BRANCHID: BRANCHID ? BRANCHID : "%",
          LIMIT: PAGESIZE ? PAGESIZE : 100,
          OFFSET: OFFSET ? OFFSET : 0,
        },
        isRefcursor: true,
        DBNAME:"ORA_FSS",
        EXCUTE_TYPE:"SQL"
      })
 
      return exits.success(result_fss);
    } catch (error) {
      sails.log.error(prefix + 'get-Psbmargincontract Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
