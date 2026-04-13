
var path = require('path')
var helperName = require(path.resolve(__dirname, '../../const/helperName.js'));
var exitsSignal = require(path.resolve(__dirname, '../../const/exitsSignal.js'))
var prefix = 'Action TPS === '
module.exports = {


  friendlyName: 'Call RSA helper',


  description: '',


  inputs: {

  },

  exits: exitsSignal,

  fn: async function (inputs, exits) {
    try {
      sails.log.info(
        prefix + "Call TPS helper inputs::::::",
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
      if(url =="/tps/TPSCHECKTRANSFERACCOUNT"){
        this.req.SignalType = "MPORDER_CHECKHUB"
      }
      else if (sails.config.custom.CHANGE_FORMAT_RESULT.includes(url)) {
        this.req.SignalType = 'TPS_GETLISTORDERENQUIRY'
      } else {
        this.req.SignalType = 'TPS'
      }

      let { method, path, query, body } = this.req
      let urlHelper = path.toUpperCase();
      let nameHelper = urlHelper.split("/")[2];
      if (helperName.TPS[nameHelper]) {
        let action = helperName.TPS[nameHelper]
        let result = await sails.helpers.tps[action].with(
          method == "POST" ? body : query
        );
        //sails.log.info(prefix + 'Call TPS helper result::::::', result)
        return exits.success(result);
      } else {
        sails.log.error(prefix + 'Call TPS helper error CANNOT ROUTE:::::: url', this.req.url)
        return exits.notFound();
      }

    } catch (error) {
      sails.log.error(prefix + 'Call TPS helper exception::::::', error, ', url', this.req.url)
      return exits.customError(error);
    }
    // All done.

  }


};
