const request = require('request');
var prefix = 'Helper TTL === '
module.exports = {


  friendlyName: 'Call request api TPS new -',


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

    try {
      let { url_api, body } = inputs
      let { URL_API_TPS_NEW,REQUESTTIMEOUT} = sails.config.custom

      //add session info to body
      // body.token = token
      // body.operatorID = operatorID

      sails.log.info(prefix + 'Call request api TPS new  begin::::::url:', url_api, ',body:', body)
      await request({
        url: URL_API_TPS_NEW + url_api,
        method: 'POST',
        gzip: true,
        timeout: REQUESTTIMEOUT,
        json: body,
        rejectUnauthorized: false

      }, async function (err, res) {
        if (err) {
          sails.log.error(prefix + 'Call request api TPS new  err:::::::', URL_API_TPS_NEW + url_api, err);
          let resultException = await sails.helpers.formatExceptionError(err)
          return exits.success(resultException);
        }
        let resultBody = res.body
        sails.log.info(prefix + 'Call request api TPS new  result::::::', resultBody)

        return exits.success(resultBody);
      });
    } catch (error) {
      sails.log.error(prefix + 'Call request api TPS new  exception ::::', error);
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};

