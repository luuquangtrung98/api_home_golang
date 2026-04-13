
var prefix = 'Helper TPS === '
var path = require('path')
var moment = require('moment')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-Bctradingacc-Psbclientcontract',


  description: '',


  inputs: {
    CLIENTID: {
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
      sails.log.info(prefix + 'get-Bctradingacc-Psbclientcontract inputs::::::', inputs)
      let { PAGESIZE, PAGENUMBER, CLIENTID} = inputs

      let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      let function_name_12 = functionName.TPS.GET_BCTRADINGACC_PSBCLIENTCONTRACT_T12
      let function_name_0 = functionName.TPS.GET_BCTRADINGACC_PSBCLIENTCONTRACT_T0

      var result12 = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_name_12,
        bindVar: {
          CLIENTID: CLIENTID ? CLIENTID : '%',
          LIMIT: PAGESIZE ? PAGESIZE : 100,
          OFFSET: OFFSET ? OFFSET : 0,
        }, 
        DATABASE: 'BO',
      })
      sails.log.error("result12: ",result12.DT)

      var result0 = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_name_0,
        bindVar: {
          CLIENTID: CLIENTID ? CLIENTID : '%',
          LIMIT: PAGESIZE ? PAGESIZE : 100,
          OFFSET: OFFSET ? OFFSET : 0,
        }, 
        DATABASE: 'FO',
      })

      let array_T1_T2 = result12.ERR_CODE =="0" && result12.DT.length > 0 ?result12.DT :[]
      let array_T0 = result0.ERR_CODE =="0" && result0.DT.length > 0 ?result0.DT :[]
      sails.log.error("array_T1_T2: ",array_T1_T2)
      sails.log.error("array_T0: ",array_T0)

      array_T1_T2 = array_T1_T2.map(item1 => {
        // Tìm phần tử trong mảng 2 có cùng CLIENTID, SUBACCOUNTID, TRADINGACCSEQ, INSTRUMENTID
        let matchItem = array_T0.find(item2 =>
          Object.keys(item1).filter(key => key.includes('ID') || key === 'TRADINGACCSEQ').every(key => item1[key] === item2[key])
        );
      
        // Merge các cột T0 nếu có
        if (matchItem) {
          Object.keys(item1).filter(key => key.includes('T0')).forEach(key => {
            item1[key] = matchItem[key];
          });
        }
      
        return item1;
      });

      result12.DT =array_T1_T2
      return exits.success(result12);
    } catch (error) {
      sails.log.error(prefix + 'get-Bctradingacc-Psbclientcontract Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  }


};
