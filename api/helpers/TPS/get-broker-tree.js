
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'GET TSFORDERHISTORY FROM LIST AEID',


  description: '',


  inputs: {

  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Get AEID detail inputs::::::', inputs)
      let function_name = functionName.TPS.PRC_GET_MOIGIOI

      //goi api lấy cây môi giới
      var result = await sails.helpers.bps.callBpsServer.with({
        funckey: function_name,
        bindVar: {
        },
        isRefcursor: true
      })
      // sails.log.error("result.DT: ", result.DT)
      if (result.DT && result.DT.length > 0) {

        var result = await sails.helpers.tps.convertData.with({
          // funckey: function_name,
          data: result.DT,
          options: {
            idKey: 'ID',
            parentKey: 'TRUONG_TEAM',
            childrenKey: 'children'
          }
        })

      }
      // sails.log.error('get-broker-tree result::::::', tree)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Get AEID detail Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  },

};
