
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Do withdraw transfer',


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
    //06/11/2023 Bank account theo hub
    ,
    V_HUB_mvBankId: {
      type: 'string',
      required: false
    }
    ,
    V_HUB_inputBankName: {
      type: 'string',
      required: false
    }
    ,
    V_HUB_mvDestAccountName: {
      type: 'string',
      required: false
    }
    ,
    V_HUB_mvDestBankAccountID: {
      type: 'string',
      required: false
    }
    //06/11/2023 Bank account theo hub
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info('Do withdraw transfer inputs::::::', inputs)
      let { v_subAccountID, v_clientID, v_Amount, v_Remark, v_Reference,V_HUB_mvBankId,V_HUB_inputBankName,V_HUB_mvDestAccountName,V_HUB_mvDestBankAccountID } = inputs
      let p_AmountDivision = parseFloat(v_Amount) / 1000
      let url_api = urlApi.TTL.DO_FUND_TRANSFER
      let body = {
        clientID: v_clientID,
        clientName: '',
        subAccountID: v_subAccountID,
        //investorTypeID: "X",
        // subAccountName: subAccountName,
        mvDestTradingAccSeq: "",
        mvDestClientID: "",
        mvBankId: V_HUB_mvBankId,
        mvDestBankID: '',
        inputBankName: V_HUB_inputBankName,
        inputBankBranch: '',
        mvDestAccountName: V_HUB_mvDestAccountName,
        mvDestBankAccountID: V_HUB_mvDestBankAccountID,
        mvAmount: p_AmountDivision.toString(),
        mvTransferType: "W",
        mvPersonCharged: "",
        mvWithdrawAmt: "",
        mvAvaiableAmt: "",
        mvTransferFee: "0",
        mvRemark: v_Remark,
        channelID: 'MPF',
        reference: v_Reference,
        cashDWChannel:'C'
      }
      var result = await sails.helpers.ttl.callRequestApiWithSession(url_api, body);
      sails.log.info('Do withdraw transfer result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.info('Do withdraw transfer error::::::', error)
      return exits.error(error);
    }
    // All done.

  }


};
