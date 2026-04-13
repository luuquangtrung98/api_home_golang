
var prefix = 'Helper TPS=== '
var path = require('path');
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'Check ID number is existed',


  description: '',


  inputs: {
    v_IDNUMBER: {
      type: 'string',
      required: true,
      //maxLength:2
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Check ID number is existed inputs::::::', inputs)
      let { v_IDNUMBER } = inputs
      let function_name = functionName.TPS.CHECK_IDNUMBER_EXIST

      /*
      let function_name = functionName.TPS.CHECK_SMS_EXIST
      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          IDNUMBER: v_IDNUMBER
        }
      })*/
      var result = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: function_name,
        bindVar: {
          IDNUMBER: v_IDNUMBER
        }
      })
      sails.log.warn(prefix + 'Check ID number is existed result::::::', result)
      if (result.ERR_CODE == 0 && result.DT.length > 0) {
        let rs = {
          ERR_CODE: -1,
          ERR_DESC: 'CMND đã tồn tại'
        }
        return exits.success(rs);
      } else return exits.success(result);


    } catch (error) {
      sails.log.error(prefix + 'Check ID number is existed Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
