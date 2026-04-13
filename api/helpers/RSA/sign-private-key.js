
var crypto = require('crypto');
var fs = require('fs');
const path = require('path');
var prefix = 'Helper RSA === '
module.exports = {


  friendlyName: 'Sign data by private key',


  description: '',


  inputs: {
    data: {
      type: 'string',
      required: true
    }
  },


  exits: {

  },


  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Sign data by private key inputs::::::', inputs)
      let { data } = inputs
      let { custom } = sails.config
      // Reading private key file

      var PRIVKEY = fs.readFileSync(path.join(custom.RSA.KEY_FOLDER,
        'private_key'), 'utf8');
   

      const message = data;
      const sign = crypto.createSign('SHA1');
      sign.update(message);
      sign.end();
      const signature = sign.sign(PRIVKEY);
      return exits.success(signature.toString("base64"));
      // All done.
    } catch (error) {
      sails.log.error(prefix + 'Sign data by private key Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};
