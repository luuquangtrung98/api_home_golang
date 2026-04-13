
var crypto = require('crypto');
var fs = require('fs');
const path = require('path');
var prefix = 'Helper RSA === '
module.exports = {


  friendlyName: 'Encrypt data by private key',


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
      sails.log.info(prefix + 'Encrypt data by private key inputs::::::', inputs)
      let { data } = inputs
      let { custom } = sails.config
      // Reading private key file
      /*
      var PRIVKEY = fs.readFileSync(path.join(custom.RSA.KEY_FOLDER,
        'private_key'), 'utf8');

      // Defining my msg
      let myMSG = data
      // Encrypting msg with privateEncrypt method


      const encmsg = crypto.privateEncrypt({
        key: PRIVKEY,
        passphrase: '',
      },
        Buffer.from(myMSG, 'utf8'))
        .toString('base64');
*/
      // Converting string to buffer 
      var PRIVKEY = fs.readFileSync(path.join(custom.RSA.KEY_FOLDER,
        'private_key'), 'utf8');
      const signature = crypto.sign("sha256", Buffer.from(data), {
        key: PRIVKEY,
        passphrase: '',
        padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
      })

      return exits.success(encmsg.toString());
      // All done.
    } catch (err) {
      sails.log.error(prefix + 'Encrypt data by private key Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};
