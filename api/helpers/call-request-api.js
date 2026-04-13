const request = require('request');
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../api/const/urlApi.js'));
module.exports = {


  friendlyName: 'Call request api with session',


  description: '',


  inputs: {
    url_api: {
      type: 'string',
      required: true
    },
    body: {
      type: 'json',
      required: true
    }
  },


  exits: {

  },


  fn: async function (inputs, exits) {

    let { url_api, body } = inputs
    let { REQUESTTIMEOUT,REQUEST_KEEP_ALIVE } = sails.config.custom
    if (url_api.includes(urlApi.TTL.SET_LOGIN_SESSION)) sails.log.info('Call request api begin::::::url:', url_api)
    else sails.log.info('Call request api begin::::::url:', url_api, ',body:', body)
    try {
      await request({
        url: url_api,
        method: 'POST',
        gzip: true,
        timeout: REQUESTTIMEOUT,
        json: body,
        forever :REQUEST_KEEP_ALIVE

      }, async function (err, res) {
        if (err) {
          sails.log.error('Call request api err::::::', url_api, err);
          let resultException = await sails.helpers.formatExceptionError(err)
          return exits.success(resultException);
        }

        sails.log.info('Call request api result::::::', res.body)
        return exits.success(res.body);

      });
    } catch (error) {
      sails.log.error('Call request api exception ::::', url_api, error);
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};

