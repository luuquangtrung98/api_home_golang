
var prefix = 'Helper TPS === '
var path = require('path')
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'get-allcode-list',


  description: '',

  inputs: {

    ALLCODE: {
      type: 'string',
      required: true,
      //maxLength:2
    },
    PAGESIZE: {
      type: 'string',
      required: false,
      //maxLength:2
    },
    PAGENUMBER: {
      type: 'string',
      required: false,
      //maxLength:2
    }, 

  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'get-allcode-list inputs::::::', inputs)
      let {  PAGESIZE, PAGENUMBER,ALLCODE } = inputs

      let OFFSET = (PAGENUMBER - 1) * PAGESIZE

      var result = await sails.helpers.bpsdb2.callBpsServer.with({
        funckey: ALLCODE,
        bindVar: {
          LIMIT: PAGESIZE ? PAGESIZE : 100,
          OFFSET: OFFSET ? OFFSET : 0,
        },
        DATABASE:'BO',
        isRefcursor: false
      })

      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'get-allcode-list Exception::::::', error)
      //let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.  

  }
 

};
