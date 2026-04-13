
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Do fund Transfer new',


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
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Do fund Transfer new inputs::::::', inputs)
      let {v_mvDestTradingAccSeq, v_clientID, v_clientName, v_inputBankName, v_mvDestAccountName, v_mvDestBankAccountID, v_mvDestClientID, v_mvDestSubAccountID, v_mvDestBankID, v_subAccountID, v_Remark, v_Amount, v_Reference } = inputs
      let p_AmountDivision = parseFloat(v_Amount) / 1000
      let url_api = urlApi.TTL.DO_FUND_TRANSFER
      let { TPB,ACCOUNTCODE_TPB } = sails.config.custom
      // let body = {
      //   clientID: v_clientID,
      //   clientName: v_clientName,
      //   subAccountID: v_subAccountID,
      //   //investorTypeID: "X",
      //   // subAccountName: subAccountName,
      //   mvDestTradingAccSeq: v_mvDestTradingAccSeq,
      //   mvDestClientID: v_mvDestClientID,
      //   mvBankId: v_mvDestBankID,
      //   accountCode: '',
      //   mvDestBankID: v_mvDestBankID,
      //   inputBankName: v_inputBankName,
      //   inputBankBranch: '',
      //   mvDestAccountName: v_mvDestAccountName,
      //   mvDestBankAccountID: v_mvDestBankAccountID,
      //   mvAmount: p_AmountDivision.toString(),
      //   mvTransferType: "D",
      //   mvPersonCharged: "",
      //   mvWithdrawAmt: "",
      //   mvAvaiableAmt: "",
      //   mvTransferFee: "0",
      //   mvRemark: v_Remark,
      //   mvDestSubAccountID: v_mvDestSubAccountID,
      //   channelID: 'MPF',
      //   reference: v_Reference
      // }

      let body = {
        clientName: v_clientName,
        inputBankBranch: '',
        inputBankName: v_inputBankName,
        mvAmount: p_AmountDivision.toString(),
        mvAvaiableAmt: "",
        mvBankId: v_mvDestBankID,
        mvDestAccountName: v_mvDestAccountName,
        mvDestBankAccountID: v_mvDestBankAccountID,
        mvDestBankID: v_mvDestBankID,
        mvDestClientID: v_mvDestClientID,
        mvDestSubAccountID: v_mvDestSubAccountID,
        mvDestTradingAccSeq: v_mvDestTradingAccSeq,
        mvPersonCharged: "",
        mvRemark: v_Remark,
        mvTransferFee: "0",
        mvTransferType: "D",
        mvWithdrawAmt: "",
        subAccountID: v_subAccountID,
        channelID: 'MPF',
        clientID: v_clientID,
        //investorTypeID: "X",
        // subAccountName: subAccountName,
        reference: v_Reference,
        accountCode: ACCOUNTCODE_TPB,
      }
      var result = await sails.helpers.ttl.preCallApi(url_api, body);
      sails.log.warn(prefix + 'Do fund Transfer new result::::::', result)
      if (result.errorCode != 'OLS0000') {
        let msgData = '{' + v_Remark + '} + {' + v_Amount + '}'
        await sails.helpers.sendSingleEmail.with(
          {
            errorCode: result.errorCode,
            errorMessage: result.errorMessage,
            url: url_api,
            data: msgData
          }
        )
      }
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Do fund Transfer new exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
