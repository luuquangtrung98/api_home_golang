
var crypto = require('crypto');
var fs = require('fs');
const path = require('path');
var prefix = 'Helper RSA === '
module.exports = {


  friendlyName: 'Verify data by public key',


  description: '',


  inputs: {

    data: {
      type: 'string',
      required: true
    },
    signature: {
      type: 'string',
      required: true
    }
  },


  exits: {
  },


  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Verify data by public key inputs::::::', inputs)
      let { data, signature } = inputs
      let { custom } = sails.config
      // Reading private key file
      var publicKey = fs.readFileSync(path.join(custom.RSA.KEY_FOLDER,
        'public_key'), 'utf8');
        /*
      const publicKey1 = crypto.createPublicKey(
        {
          key: publicKey,
          format: 'pem',
          type: 'pkcs1'
        });
     */
      const isVerified = crypto.verify(
        "RSA-SHA1",
        Buffer.from(data),
        {
          key: publicKey,
          //padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
        },
        Buffer.from(signature, 'base64')
      )
      sails.log.info(prefix + 'Verify data by public key result::::::', isVerified)
      return exits.success({ isVerified });
      // All done.
    } catch (err) {
      sails.log.error(prefix + 'Verify data by public key Exception:::::', err.message)
      return exits.success({ isVerified: false });
    }
  }


};
