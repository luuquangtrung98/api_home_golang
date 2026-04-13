
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-list-broker-sales',


  description: '',


  inputs: {
    FRDATE: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    TODATE: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    MOIGIOI: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    // CLIENTID: {
    //   type: 'string',
    //   required: false,
    //   //maxLength:2
    // },
    // CLIENTTYPE: {
    //   type: 'string',
    //   required: false,
    //   //maxLength:2
    // },
    BRANCHID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    DEPARTMENTID: {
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
      sails.log.info(prefix + 'get-list-broker-sales inputs::::::', inputs)
      let { FRDATE, TODATE, MOIGIOI, CLIENTID, CLIENTTYPE, BRANCHID, DEPARTMENTID, PAGESIZE, PAGENUMBER } = inputs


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
      //     operator: MOIGIOI,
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


      let function_name = functionName.TPS.PRC_GET_LIST_BROKER_SALES


      let OFFSET = (PAGENUMBER - 1) * PAGESIZE
      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          FRDATE: FRDATE ? FRDATE : "",
          TODATE: TODATE ? TODATE : "",
          MOIGIOI: MOIGIOI,
          // CLIENTID: CLIENTID ? CLIENTID : "",
          // CLIENTTYPE: CLIENTTYPE ? CLIENTTYPE : "",
          BRANCHID: BRANCHID ? BRANCHID : "",
          DEPARTMENTID: DEPARTMENTID ? DEPARTMENTID : "",
          LIMIT: PAGESIZE ? PAGESIZE : 100,
          OFFSET: OFFSET ? OFFSET : 0,
        },
        isRefcursor: true
      })
      sails.log.error('get-list-broker-salesg result:============================:::::', result)

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'get-list-broker-sales Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
