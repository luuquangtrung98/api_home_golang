
var crypto = require('crypto');
var prefix = 'Helper RSA === '

module.exports = {


  friendlyName: 'Decrypt data by public key',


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
      sails.log.info(prefix + 'Decrypt data by public key inputs::::::', inputs)
      let { publicKey, data } = inputs

      // Reading public key file
      /*
      var PUBKEY = fs.readFileSync(path.join(RSA.KEY_FOLDER,
        'public_key'), 'utf8');
        */
      // Defining my msg
      let myMSG = data;
      // Encrypting msg with privateEncrypt method
      encmsg = crypto.publicDecrypt(publicKey,
        Buffer.from(myMSG, 'base64')).toString()
        ;
      // All done.
      var array = JSON.parse(encmsg);

      return exits.success(array);
    } catch (error) {
      sails.log.error(prefix + 'Decrypt data by public key Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};
