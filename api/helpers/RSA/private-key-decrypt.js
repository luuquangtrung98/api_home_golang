
var crypto = require('crypto');
var fs = require('fs');
const path = require('path');
var prefix = 'Helper RSA === '
module.exports = {


  friendlyName: 'Decrypt data by private key',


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
      sails.log.info(prefix + 'Decrypt data by private key inputs::::::', inputs)
      let { data } = inputs
      let { custom } = sails.config

      // Reading private key file
      var PRIVKEY = fs.readFileSync(path.join(custom.RSA.KEY_FOLDER,
        'private_key'), 'utf8');

      // Defining my msg
      let myMSG = data
      // Encrypting msg with privateEncrypt method

      const encmsg = crypto.privateDecrypt(
        {
          key: PRIVKEY,
          passphrase: '',
        },
        Buffer.from(myMSG, "base64")
      );
      return exits.success(encmsg.toString());
      // All done.
    } catch (err) {
      sails.log.error(prefix + 'Decrypt data by private key Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};
