
var prefix = 'Helper TPS === '
var path = require('path')
var moment = require('moment')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-Nav',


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
    OPERATOR: {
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
      sails.log.info(prefix + 'get-Nav inputs::::::', inputs)
      let { PAGESIZE, PAGENUMBER, CLIENTID,SUBACCOUNTID,OPERATOR } = inputs

      // // lấy list operator và cấp dưới 
      // let function_name_getoperator = functionName.TPS.PRC_GET_MOIGIOI

      // var list_operator = await sails.helpers.bps.callBpsServer.with({
      //   funckey: function_name_getoperator,
      //   bindVar: {
      //   },
      //   isRefcursor: true
      // })
      // // sails.log.error("result.DT: ", result.DT)
      // var list_operator_all
      // if (list_operator.DT && list_operator.DT.length > 0) {

      //   list_operator_all = await sails.helpers.tps.convertDataBroker.with({
      //     // funckey: function_name,
      //     data: list_operator.DT,
      //     operator: OPERATOR,
      //     options: {
      //       idKey: 'ID',
      //       parentKey: 'TRUONG_TEAM',
      //       childrenKey: 'children'
      //     }
      //   })
      // }


      // let LIST_OPERATORID_IN = '('
      // for (var i = 0, length = list_operator_all.length; i < length; i++) {
      //   if (i == list_operator_all.length - 1) { 
      //     LIST_OPERATORID_IN = LIST_OPERATORID_IN + "'" + list_operator_all[i] + "'"
      //   }
      //   else {
      //     LIST_OPERATORID_IN = LIST_OPERATORID_IN + "'" + list_operator_all[i] + "'" + ","
      //   }

      // }
      // LIST_OPERATORID_IN = LIST_OPERATORID_IN + ")"


      let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      let function_name = functionName.TPS.GET_NAV

      // var result = await sails.helpers.bpsdb2.callBpsServer.with({
      //   funckey: function_name,
      //   bindVar: {
      //     CLIENTID: CLIENTID ? CLIENTID : '%',
      //     SUBACCOUNTID: SUBACCOUNTID ? SUBACCOUNTID : "%",
      //     OPERATOR: OPERATOR?OPERATOR:'%',
      //     LIMIT: PAGESIZE ? PAGESIZE : 100,
      //     OFFSET: OFFSET ? OFFSET : 0,
      //   }, 
      //   DATABASE: 'BO',
      // })
      var result_fss = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          CLIENTID: CLIENTID ? CLIENTID : '%',
           SUBACCOUNTID: SUBACCOUNTID ? SUBACCOUNTID : "%",
           OPERATOR: OPERATOR?OPERATOR:'%',
           LIMIT: PAGESIZE ? PAGESIZE : 100,
           OFFSET: OFFSET ? OFFSET : 0,
        },
        isRefcursor: true,
        DBNAME:"ORA_FSS",
        EXCUTE_TYPE:"SQL"
      })
 
      return exits.success(result_fss);
    } catch (error) {
      sails.log.error(prefix + 'get-Nav Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
