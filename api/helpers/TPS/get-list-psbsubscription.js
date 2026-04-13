
var prefix = 'Helper TPS === '
var path = require('path')
var moment = require('moment')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-list-psbsubscription',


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
    INSTRUMENTID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    STARTDATE: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    ENDDATE: {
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
      sails.log.info(prefix + 'get-list-psbsubscription inputs::::::', inputs)
      let { CLIENTID,SUBACCOUNTID,INSTRUMENTID,STARTDATE,ENDDATE,PAGESIZE,PAGENUMBER,OPERATOR} = inputs

      // lấy list operator và cấp dưới 
      let function_name_getoperator = functionName.TPS.PRC_GET_MOIGIOI
      return exits.success({
              "errorCode": "OLS0000",
              "errorMessage": "",
              "returnCode": 0,
              "totalCount": 0,
              "mvResult": "",
              "mvOrderBeanList": [
                  
              ]
          });

      var list_operator = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name_getoperator,
        bindVar: {
        },
        isRefcursor: true
      })
      // sails.log.error("result.DT: ", result.DT)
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
      let function_name = functionName.TPS.GET_LIST_PSBSUBSCRIPTION

      let OFFSET = (PAGENUMBER - 1) * PAGESIZE
     
      var result = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          CLIENTID: CLIENTID?CLIENTID:'%',
          SUBACCOUNTID: SUBACCOUNTID?SUBACCOUNTID:'%',
          OPERATOR:LIST_OPERATORID_IN,
          INSTRUMENTID: INSTRUMENTID?INSTRUMENTID:'%',
          STARTDATE: STARTDATE?STARTDATE:'01/01/2000',
          ENDDATE: ENDDATE?ENDDATE:moment(moment(), "YYYY-MM-DD").format('DD/MM/YYYY'),
          LIMIT: PAGESIZE ? PAGESIZE : 100,
          OFFSET: OFFSET ? OFFSET : 0,
        },
        DATABASE:'BO',
      })  
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'get-list-psbsubscription Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
