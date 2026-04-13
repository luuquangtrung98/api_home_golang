
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'Get broker info',


  description: '',


  inputs: {
    OPERATOR: {
      type: 'string',
      required: false,
      //maxLength:2
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info('Get broker info inputs::::::', inputs)
      let { OPERATOR } = inputs


      // lấy list operator và cấp dưới
      let function_name_getoperator = functionName.TPS.PRC_GET_MOIGIOI

      var list_operator = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name_getoperator,
        bindVar: {
        },
        DBNAME:"ORA_INTERNAL",
        EXCUTE_TYPE:"none",
        isRefcursor: true
      })
      sails.log.error("list_operator: ", list_operator)
      var list_operator_all
      if (list_operator.DT && list_operator.DT.length > 0) {

        list_operator_all = await sails.helpers.tps.convertDataBroker.with({
          // funckey: function_name,
          data: list_operator.DT,
          operator: OPERATOR,
          options: {
            idKey: 'ID',
            parentKey: 'TRUONG_TEAM',
            childrenKey: 'children'
          }
        })
      }


       let LIST_OPERATORID_IN = '('
      for (var i = 0, length = list_operator_all.length; i < length; i++) {
        if (i == list_operator_all.length - 1) {
          LIST_OPERATORID_IN = LIST_OPERATORID_IN + "'" + list_operator_all[i] + "'"
        }
        else {
          LIST_OPERATORID_IN = LIST_OPERATORID_IN + "'" + list_operator_all[i] + "'" + ","
        }

      }
      LIST_OPERATORID_IN = LIST_OPERATORID_IN + ")"
      
      
      sails.log.error('======================================LIST_OPERATORID_IN=======================', LIST_OPERATORID_IN)


      let function_name = functionName.TPS.GET_BROKER_INFO

      // var result = await sails.helpers.bpsdb2.callBpsServer.with({
      //   funckey: function_name,
      //   bindVar: {
      //     OPERATORID: OPERATOR ? OPERATOR : '%'
      //   },
      //   DATABASE: 'BO',
      // })

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          OPERATORID: OPERATOR ? OPERATOR : '%'
        },
        isRefcursor: true,
        DBNAME:"ORA_FSS",
        EXCUTE_TYPE:"SQL"
      })
      sails.log.error('======================================result=======================', result)
      if(result && result.DT&& result.DT.length > 0){
        result.DT.forEach(e => {
          // sails.log.error('=============================================================', e)
          Object.entries(e).forEach(([key, value]) => {
            e["LIST_OPERATORID_CAP_DUOI"] = LIST_OPERATORID_IN
          })
        })
      }
      
      return exits.success(result);
    } catch (error) {
      sails.log.error('Get broker info Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
