
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Do withdraw transfer new',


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
    },
    v_clientName: {
      type: 'string',
      required: false
    },
    v_inputBankName: {
      type: 'string',
      required: false
    },
    v_mvDestAccountName: {
      type: 'string',
      required: false
    },
    v_mvDestBankAccountID: {
      type: 'string',
      required: false
    },
    v_mvDestClientID: {
      type: 'string',
      required: false
    },
    v_mvDestSubAccountID: {
      type: 'string',
      required: false
    },
    v_mvDestBankID: {
      type: 'string',
      required: false
    },
    v_mvDestTradingAccSeq: {
      type: 'string',
      required: false
    },

    //06/11/2023 Bank account theo hub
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
      sails.log.info('Do withdraw transfer new inputs::::::', inputs)
      let {v_mvDestTradingAccSeq, v_clientID, v_clientName, v_inputBankName, v_mvDestAccountName, v_mvDestBankAccountID, v_mvDestClientID, v_mvDestSubAccountID, v_mvDestBankID, v_subAccountID, v_Remark, v_Amount, v_Reference 
        ,V_HUB_mvBankId,V_HUB_inputBankName,V_HUB_mvDestAccountName,V_HUB_mvDestBankAccountID
      } = inputs
      let p_AmountDivision = parseFloat(v_Amount) / 1000
      let url_api = urlApi.TTL.DO_FUND_TRANSFER
      let { TPB } = sails.config.custom
      let body = {
        clientID: v_clientID,
        clientName: v_clientName,
        subAccountID: v_subAccountID,
        //investorTypeID: "X",
        // subAccountName: subAccountName,
        mvDestTradingAccSeq: v_mvDestTradingAccSeq,
        mvDestClientID: v_mvDestClientID,
        mvBankId: V_HUB_mvBankId,
        //accountCode: '',
        mvDestBankID: v_mvDestBankID,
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
        mvDestSubAccountID: v_mvDestSubAccountID,
        // channelID: 'AB',
        channelID: 'MPF',
        reference: v_Reference,
        cashDWChannel:'C'
      }
      var result = await sails.helpers.ttl.callRequestApiWithSession(url_api, body);
      sails.log.info('Do withdraw transfer new result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.info('Do withdraw transfer new error::::::', error)
      return exits.error(error);
    }
    // All done.

  }


};
