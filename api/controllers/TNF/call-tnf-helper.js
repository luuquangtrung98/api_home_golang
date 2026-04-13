
const { log } = require('console');
var path = require('path')
var helperName = require(path.resolve(__dirname, '../../const/helperName.js'));
var exitsSignal = require(path.resolve(__dirname, '../../const/exitsSignal.js'))
var prefix = 'Action TNF === '
module.exports = {


  friendlyName: 'Call TNF helper',


  description: '',


  inputs: {

  },

  exits: exitsSignal,

  fn: async function (inputs, exits) {
    try {
      sails.log.info(
        prefix + "Call TNF helper inputs::::::",
        this.req.body,
        ", url",
        this.req.path,
        ", query",
        this.req.query,
        ", method",
        this.req.method
      );
      let url = ""
      if (this.req.method === "GET" && this.req.url.includes("?")) {
        url = this.req.url.split("?")[0];
      } else {
        url = this.req.url;
      }
      this.req.SignalType = 'TNF'

      let { method, path, query, body } = this.req
      let urlHelper = path.toUpperCase();
      let nameHelper = urlHelper.split("/")[2];
      if (helperName.TNF[nameHelper]) {
        let action = helperName.TNF[nameHelper]
        let result = await sails.helpers.tnf[action].with(
          method == "POST" ? body : query
        );        
        return exits.success(result);
      } else {
        sails.log.error(prefix + 'Call TNF helper error CANNOT ROUTE:::::: url', this.req.url)
        return exits.notFound();
      }

    } catch (error) {
      sails.log.error(prefix + 'Call TNF helper exception::::::', error, ', url', this.req.url)
      return exits.customError(error);
    }
    // All done.

  }


};
