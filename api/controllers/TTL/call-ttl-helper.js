
var path = require('path')
var helperName = require(path.resolve(__dirname, '../../const/helperName.js'));
var exitsSignal = require(path.resolve(__dirname, '../../const/exitsSignal.js'))
var prefix = 'Action TLL === '
module.exports = {


  friendlyName: 'Call TTL helper',


  description: '',


  inputs: {
  },

  exits: exitsSignal,
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Call TTL helper inputs::::::', this.req.body, ', url', this.req.url)
      this.req.SignalType = 'TTL'
      let { body } = this.req
      let urlHelper = this.req.url.toUpperCase();
      let nameHelper = urlHelper.split("/")[2];
      if (helperName.TTL[nameHelper]) {
        let action = helperName.TTL[nameHelper]
        let result = await sails.helpers.ttl[action].with(
          body
        );
        //sails.log.info(prefix + 'Call TTL helper result::::::', result)
        return exits.success(result);
      } else {
        sails.log.error(prefix + 'Call TTL helper error CANNOT ROUTE:::::: url', this.req.url)
        return exits.notFound();
      }

    } catch (error) {
      sails.log.error(prefix + 'Call TTL helper exception::::::', error, ', url', this.req.url)
      return exits.customError(error);
    }
    // All done.

  }


};
