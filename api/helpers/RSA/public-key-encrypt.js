
var crypto = require('crypto');
var prefix = 'Helper RSA === '

module.exports = {


  friendlyName: 'Encrypt data by public key',


  description: '',


  inputs: {
    publicKey: {
      type: 'string',
      required: true
    },
    data: {
      type: 'string',
      required: true
    }
  },


  exits: {

  },


  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Encrypt data by public key inputs::::::', inputs)
      let { publicKey, data } = inputs

      // Reading public key file
      /*
      var PUBKEY = fs.readFileSync(path.join(RSA.KEY_FOLDER,
        'public_key'), 'utf8');
        */
      // Defining my msg
      let myMSG = data;
      // Encrypting msg with privateEncrypt method
      encmsg = crypto.publicEncrypt(publicKey,
        Buffer.from(myMSG, 'utf8'))
        .toString('base64');
      // All done.
      return exits.success(encmsg);
    } catch (error) {
      sails.log.error(prefix + 'Encrypt data by public key Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};
