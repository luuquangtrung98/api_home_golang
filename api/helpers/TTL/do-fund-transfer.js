
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Do fund Transfer',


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
      sails.log.info(prefix + 'Do fund Transfer inputs::::::', inputs)
      let { v_subAccountID, v_clientID, v_Amount, v_Remark, v_Reference } = inputs
      let p_AmountDivision = parseFloat(v_Amount) / 1000
      let url_api = urlApi.TTL.DO_FUND_TRANSFER
      let {ACCOUNTCODE_MP } = sails.config.custom
      let body = {
        clientID: v_clientID,
        clientName: '',
        subAccountID: v_subAccountID,
        //investorTypeID: "X",
        // subAccountName: subAccountName,
        mvDestTradingAccSeq: "",
        mvDestClientID: "",
        mvBankId: 'TPB',
        mvDestBankID: '',
        inputBankName: '',
        inputBankBranch: '',
        mvDestAccountName: '',
        mvDestBankAccountID: '',
        mvAmount: p_AmountDivision.toString(),
        mvTransferType: "D",
        mvPersonCharged: "",
        mvWithdrawAmt: "",
        mvAvaiableAmt: "",
        mvTransferFee: "0",
        mvRemark: v_Remark,
        channelID: 'MPF',
        reference: v_Reference,
        cashDWChannel:'C',
        accountCode: ACCOUNTCODE_MP,
      }
      var result = await sails.helpers.ttl.preCallApi(url_api, body);
      sails.log.warn(prefix + 'Do fund Transfer result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Do fund Transfer exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
