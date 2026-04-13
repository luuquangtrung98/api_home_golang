const request = require('request');
var prefix = 'Helper TPS === '
var moment = require('moment')
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'call-create-report',


  description: '',


  inputs: {
    body: {
      type: 'json',
      required: true
    }
  },


  exits: {

  },


  fn: async function (inputs, exits) {

    try {
      let { url_api, body, retryCount, OBJNAME, ACTION } = inputs
      let { URL_API_REPORT_MPORDER, SESSION_API_ECONTRACT, RETRY_TIMES_TTL, REQUESTTIMEOUT_API_REPORT } = sails.config.custom

      let { token } = SESSION_API_ECONTRACT
      let resultRetryCallAPI
      let retryTimes = RETRY_TIMES_TTL - retryCount //số lần thực hiện loop còn lại
      let indexLoop = retryCount + 1 //vị trí index của loop hiện tại

      await request({
        url: URL_API_REPORT_MPORDER,
        method: 'POST',
        gzip: true,
        timeout: REQUESTTIMEOUT_API_REPORT,
        json: body,
        forever: false,
      }, async function (err, res) {
        if (err) {
          sails.log.error(prefix + 'call-create-report err:::::::', URL_API_REPORT, err);
          let resultException = await sails.helpers.formatExceptionError(err)
          return exits.success(resultException);
        }
        // sails.log.error('========================call-create-econtract res.body.code==================== ::::::', res.body.code)
        // sails.log.error('========================call-create-econtract==================== ::::::', res.body)
        return exits.success(res.body);
      });
    } catch (error) {
      sails.log.error(prefix + 'call-create-report ::::', error);
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};

