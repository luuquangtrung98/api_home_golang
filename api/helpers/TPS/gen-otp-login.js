
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'gen-otp-login',


  description: '',


  inputs: {
    OTPKEY: {
      type: 'string',
      required: true,
      //maxLength:2
    },
     MOBILE: {
       type: 'string',
       required: false,
       //maxLength:2
     },
    EMAIL: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    VIA: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    OPERATOR: {
      type: 'string',
      required: false,
      //maxLength:2
    }

  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'gen-otp-login inputs::::::', inputs)
      let { OTPKEY, MOBILE, EMAIL, VIA, OPERATOR } = inputs


      let function_name = functionName.TPS.GEN_OTP_LOGIN

      // var result = await sails.helpers.bps.callBpsServer.with({
      //   funckey: function_name,
      //   bindVar: {
      //     CLIENTID: CLIENTID ? CLIENTID : '%',
      //     // SUBACCOUNTID: SUBACCOUNTID ? SUBACCOUNTID : '%',
      //     FULLNAME: FULLNAME ? FULLNAME : "%",
      //     // OPERATOR: LIST_OPERATORID_IN ,
      //     OPERATOR:OPERATOR ?OPERATOR:"%",
      //     LIMIT: PAGESIZE ? PAGESIZE : 100,
      //     OFFSET: OFFSET ? OFFSET : 0,
      //   },
      //   DATABASE: 'BO',
      // })

      var result_fss = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          OTPKEY: OTPKEY,
           MOBILE: MOBILE,
           EMAIL: EMAIL ? EMAIL : "%",
           VIA:VIA,
           OPERATOR:OPERATOR ?OPERATOR:"%"
        },
        isRefcursor: false,
        DBNAME:"ORA_FSS",
        EXCUTE_TYPE:"PROC"
      })
      sails.log.info(prefix + 'gen-otp-login result::::::', result_fss)
        
      return exits.success(result_fss);
    } catch (error) {
      sails.log.error(prefix + 'gen-otp-login Exception::::::', error)
      return exits.success([]);
    }
    // All done.

  }

  
};
