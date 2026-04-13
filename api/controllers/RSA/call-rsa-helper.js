
var path = require('path')
var helperName = require(path.resolve(__dirname, '../../const/helperName.js'));
var exitsSignal = require(path.resolve(__dirname, '../../const/exitsSignal.js'))
var prefix = 'Action RSA === '
module.exports = {


  friendlyName: 'Call RSA helper',


  description: '',


  inputs: {

  },

  exits: exitsSignal,

  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Call RSA helper inputs::::::', this.req.body, ', url', this.req.url)
      this.req.SignalType = 'RSA'
      let { body } = this.req
      let urlHelper = this.req.url.toUpperCase();
      let nameHelper = urlHelper.split("/")[2];
      if (helperName.RSA[nameHelper]) {
        let action = helperName.RSA[nameHelper]
        let result = await sails.helpers.rsa[action].with(
          body
        );
        sails.log.info(prefix + 'Call RSA helper result::::::', result)
        return exits.success(result);
      } else {
        sails.log.error(prefix + 'Call RSA helper error CANNOT ROUTE:::::: url', this.req.url)
        return exits.notFound();
      }

    } catch (error) {
      sails.log.error(prefix + 'Call RSA helper exception::::::', error, ', url', this.req.url)
      return exits.customError(error);
    }
    // All done.

  }


};
