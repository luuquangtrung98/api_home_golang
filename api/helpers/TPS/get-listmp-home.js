
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-listmp-home',


  description: '',
  inputs: {
    FULLNAME: {
      type: 'string',
      required: false,
    },
    CLIENTID: {
      type: 'string',
      required: false,
    },
    SALEID: {
      type: 'string',
      required: false,
    },
    ORDERID: {
      type: 'string',
      required: false,
    },
    PERIODID: {
      type: 'string',
      required: false,
    },
    STATUSID: {
      type: 'string',
      required: false,
    },
    TRANTYPEID: {
      type: 'string',
      required: false,
    },
    FROMAMT: {
      type: 'string',
      required: false,
    },
    TOAMT: {
      type: 'string',
      required: false,
    },
    FROMTRADEDATE: {
      type: 'string',
      required: false,
    },
    TOTRADEDATE: {
      type: 'string',
      required: false,
    },
    FROMENDDATE: {
      type: 'string',
      required: false,
    },
    TOENDDATE: {
      type: 'string',
      required: false,
    },
    PAGESIZE: {
      type: 'string',
      required: false,
    },
    PAGENUMBER: {
      type: 'string',
      required: false,
    },
    USERHOME: {
      type: 'string',
      required: true,
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'get-listmp-home inputs::::::', inputs)
      let { FULLNAME, CLIENTID, SALEID, ORDERID, PERIODID, STATUSID, TRANTYPEID, FROMAMT, TOAMT, FROMENDDATE, TOENDDATE, FROMTRADEDATE,TOTRADEDATE, PAGESIZE, PAGENUMBER, USERHOME } = inputs

      let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      let function_name = functionName.TPS.PRC_GET_LIST_MP_HOME

      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          P_HOTEN: FULLNAME ? FULLNAME : '',
          P_TKCK: CLIENTID ? CLIENTID : '',
          P_IDCSKH: SALEID ? SALEID : '',
          P_MAGD: ORDERID ? ORDERID : '',
          P_KIHAN: PERIODID ? PERIODID : '',
          P_TRANGTHAI: STATUSID ? STATUSID : '',
          P_HINHTHUC: TRANTYPEID ? TRANTYPEID : '',
          P_FROM: FROMAMT ? FROMAMT : '',
          P_TO: TOAMT ? TOAMT : '',
          P_FROMTRADEDATE: FROMTRADEDATE ? FROMTRADEDATE : '',
          P_TOTRADEDATE:TOTRADEDATE?TOTRADEDATE:'',
          P_FROMENDDATE: FROMENDDATE ? FROMENDDATE : '',
          P_TOENDDATE: TOENDDATE ? TOENDDATE : '',
          P_LIMIT: PAGESIZE ? PAGESIZE : 100,
          P_OFFSET: OFFSET ? OFFSET : 0,
          P_USERHOME: USERHOME
        },
        isRefcursor: true
      })

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'get-listmp-home Exception::::::', error)
      return exits.success([]);
    }
    // All done.

  }


};
