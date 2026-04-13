
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Do internal transfer',


  description: '',


  inputs: {
    v_subAccountID: {
      type: 'string',
      required: false
    },
    v_clientID: {
      type: 'string',
      //required: true
    },
    v_Amount: {
      type: 'string',
      required: false
    },
    v_Remark: {
      type: 'string',
      required: false
    },
    v_Reference: {
      type: 'string',
      required: false
    }
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info('Do internal transfer inputs::::::', inputs)
      let { v_subAccountID, v_clientID, v_Amount, v_Remark, v_Reference } = inputs
      let url_api = urlApi.TTL.DO_FUND_TRANSFER
      let body = {
        clientID: v_clientID,
        clientName: '',
        subAccountID: v_subAccountID,
        // subAccountName: subAccountName,
        TradingAccSeq: "1",
        mvDestTradingAccSeq: "2",
        mvDestClientID: "",
        mvBankId: 'TPB',
        mvDestBankID: 'TPB',
        inputBankName: 'Tien Phong Bank',
        inputBankBranch: '',
        mvDestAccountName: '',
        mvDestBankAccountID: '26106868001',
        mvAmount: v_Amount,
        mvTransferType: "T",
        mvPersonCharged: "",
        mvWithdrawAmt: "0",
        mvAvaiableAmt: "0",
        mvTransferFee: "0",
        mvRemark: v_Remark,
        channelID: 'AB',
        reference: v_Reference
      }
      var result = await sails.helpers.ttl.callRequestApiWithSession(url_api, body);
      sails.log.info('Do internal transfer result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.info('Do internal transfer error::::::', error)
      return exits.error(error);
    }
    // All done.

  }


};
