
var prefix = 'Helper TTL === '
var path = require('path')
var moment = require('moment')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'getListContractfee',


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
    INVESTORTYPEID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    TRADINGACCSEQ: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    INSTRUMENTID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    MARKETID: {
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
      sails.log.info(prefix + 'Get getListContractfee detail inputs::::::', inputs)
      let { FROMDATE,TODATE,CLIENTID,SUBACCOUNTID,INVESTORTYPEID,TRADINGACCSEQ,INSTRUMENTID, MARKETID,CHANNELID,SIDE,OPERATOR,AEID,PAGESIZE,PAGENUMBER} = inputs
      let OFFSET = (PAGENUMBER - 1) * PAGESIZE
      var result_fss = await sails.helpers.bps.callBpsServer.with({
        funckey: functionName.TPS.GET_LIST_CONTRACTFEE,
        bindVar: {
          FROMDATE: FROMDATE ? FROMDATE : '01/01/2000',
          TODATE: TODATE ? TODATE : moment(moment(), "YYYY-MM-DD").format('DD/MM/YYYY'),
          CLIENTID: CLIENTID ? CLIENTID : "%",
          SUBACCOUNTID: SUBACCOUNTID ? SUBACCOUNTID : "%",
          INVESTORTYPEID: INVESTORTYPEID ? INVESTORTYPEID : "%",
          OPERATOR: OPERATOR?OPERATOR:"%",
          AEID: AEID?AEID:"%",
          INSTRUMENTID: INSTRUMENTID ? INSTRUMENTID : "%",
          CHANNELID: CHANNELID ? CHANNELID : "%",
          SIDE: SIDE ? SIDE : "%",
          LIMIT: PAGESIZE ? PAGESIZE : 100,
          OFFSET: OFFSET ? OFFSET : 0,
        },
        isRefcursor: true,
        DBNAME:"ORA_FSS",
        EXCUTE_TYPE:"SQL"
      })

      //sails.log.info('FSS=====================result_fss::::::', result_fss)
      
      
      
      
      return exits.success(result_fss);
    } catch (error) {
      sails.log.error(prefix + 'Get getListContractfee detail Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
