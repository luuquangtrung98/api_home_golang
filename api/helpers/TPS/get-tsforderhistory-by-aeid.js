
var prefix = 'Helper TTL === '
var path = require('path')
var moment = require('moment')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'GET TSFORDERHISTORY FROM LIST AEID',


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
    AEID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    SYMBOL: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    CHANNELID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    SIDE: {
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
      sails.log.info('FSS=======================Get AEID detail inputs::::::', inputs)
      let { CLIENTID,SUBACCOUNTID, PAGESIZE, PAGENUMBER, OPERATOR, SYMBOL, SIDE, STATUS, CHANNELID, TODATE, FROMDATE ,AEID} = inputs
      let function_name = functionName.TPS.GET_LIST_AEID
      


      let COMPARE= ""
      let list_status = ""
      if (STATUS.toUpperCase() == 'ALL' || STATUS.toUpperCase() == '') {
        COMPARE = ' = '
        list_status = "'" + '%' + "'"
      }
      else {
        COMPARE = ' in '
        const matches = STATUS.split(",")
        for (var i = 0, length = matches.length; i < length; i++) {
          if (i == matches.length - 1) {
            list_status = list_status + "'" + matches[i] + "'"
          }
          else {
            list_status = list_status + "'" + matches[i] + "'" + ","
          }

        }
      }
      //goi api lấy TSFORDERHISTORY theo ds AEID
      let OFFSET = (PAGENUMBER - 1) * PAGESIZE
      

      // let function_name_TSFORDERHISTORY = functionName.TPS.GET_LIST_TSFORDERHISTORY
      // var result_TSFORDERHISTORY = await sails.helpers.bpsdb2.callBpsServer.with({
      //   funckey: function_name_TSFORDERHISTORY,
      //   bindVar: {
      //     FROMDATE: FROMDATE ? FROMDATE : '01/01/2000',
      //     TODATE: TODATE ? TODATE : moment(moment(), "YYYY-MM-DD").format('DD/MM/YYYY'),
      //     CLIENTID: CLIENTID ? CLIENTID : "%",
      //     SUBACCOUNTID: SUBACCOUNTID ? SUBACCOUNTID : "%",
      //     OPERATOR: OPERATOR?OPERATOR:"%",
      //     AEID: AEID?AEID:"%",
      //     SYMBOL: SYMBOL ? SYMBOL : "%",
      //     CHANNELID: CHANNELID ? CHANNELID : "%",
      //     SIDE: SIDE ? SIDE : "%",
      //     COMPARE: COMPARE,
      //     STATUS: list_status,
      //     LIMIT: PAGESIZE ? PAGESIZE : 100,
      //     OFFSET: OFFSET ? OFFSET : 0,
      //   },
      //   isRefcursor: true
      // })
      let v_CHANNELID =''
      if (CHANNELID =="MOB"){
        v_CHANNELID ='M'
      }else if(CHANNELID =="WEB"){
        v_CHANNELID ='O'
      }else if(CHANNELID =="HME"){
        v_CHANNELID ='H'
      }
      else if(CHANNELID ==""){
        v_CHANNELID ='%'
      }
      else{
        v_CHANNELID =CHANNELID
      }
      let v_strim = SYMBOL.trim()

      var result_fss = await sails.helpers.bps.callBpsServer.with({
        funckey: functionName.TPS.GET_LIST_TSFORDERHISTORY,
        bindVar: {
          FROMDATE: FROMDATE ? FROMDATE : '01/01/2000',
          TODATE: TODATE ? TODATE : moment(moment(), "YYYY-MM-DD").format('DD/MM/YYYY'),
          CLIENTID: CLIENTID ? CLIENTID : "%",
          SUBACCOUNTID: SUBACCOUNTID ? SUBACCOUNTID : "%",
          OPERATOR: OPERATOR?OPERATOR:"%",
          AEID: AEID?AEID:"%",
          SYMBOL: v_strim ? v_strim : "%",
          CHANNELID: v_CHANNELID,
          SIDE: SIDE ? SIDE : "%",
          COMPARE: COMPARE,
          STATUS: STATUS?STATUS:'%',
          LIMIT: PAGESIZE ? PAGESIZE : 100,
          OFFSET: OFFSET ? OFFSET : 0,
        },
        isRefcursor: true,
        DBNAME:"ORA_FSS",
        EXCUTE_TYPE:"SQL"
      })


      // sails.log.warn(prefix + 'Get AEID detail result::::::', result)
      return exits.success(result_fss);
    } catch (error) {
      sails.log.error(prefix + 'Get AEID detail Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
