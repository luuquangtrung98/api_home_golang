
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-list-orderenquiry',


  description: '',


  inputs: {

    CLIENTID: {
      type: 'string',
      required: false,
      //allowNull: true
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
    SYMBOL: {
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
    AEID: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    channelID: {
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
      sails.log.info('FSS===========================get-list-orderenquiry inputs::::::', inputs)
      let { CLIENTID, PAGESIZE, PAGENUMBER, OPERATOR, SYMBOL, SIDE, STATUS, SUBACCOUNTID,AEID, channelID } = inputs


      let OFFSET = (PAGENUMBER - 1) * PAGESIZE
      
      let COMPARE = ""
      let list_status = ""
      if (STATUS.toUpperCase() == 'ALL' || STATUS.toUpperCase() == '') {
        COMPARE = ' LIKE '
        list_status = "'" + '%' + "'"
      }
      else {
        COMPARE = ' in '
        const matches = STATUS.split(",")
        for (var i = 0, length = matches.length; i < length; i++) {
          if (i == matches.length - 1) {
            list_status = list_status + "@" + matches[i] + "@" 
          }
          else {
            list_status = list_status +"@" + matches[i] + "@"  + ","
          }

        }
      }
      list_status= "'" + list_status + "'"

      var result_fss = await sails.helpers.bps.callBpsServer.with({
        funckey: functionName.TPS.GET_LIST_ORDERENQUIRY,
        bindVar: {
          CLIENTID: CLIENTID?CLIENTID:'%',
          SYMBOL: SYMBOL?SYMBOL:'%',
          SIDE: SIDE?SIDE:'%',
          STATUS: list_status,
          SUBACCOUNTID: SUBACCOUNTID?SUBACCOUNTID:'%',
          AEID: AEID?AEID:'%',
          OPERATORID: OPERATOR ? OPERATOR : '%',
          channelID: channelID ? channelID : '%',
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
      sails.log.error(prefix + 'get-list-orderenquiry Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
