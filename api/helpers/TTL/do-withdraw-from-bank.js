
var prefix = 'Helper TPS=== '
var path = require('path');
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
module.exports = {


  friendlyName: 'Do withdraw from bank',


  description: '',


  inputs: {
    v_subAccountID: {
      type: 'string',
      required: true
    },
    v_clientID: {
      type: 'string',
      required: true
    },
    v_clientName: {
      type: 'string',
      required: false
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
    v_mvDestBankAccountID: {
      type: 'string',
      required: true
    },
    v_inputBankName: {
      type: 'string',
      required: true
    },
    v_mvDestClientID: {
      type: 'string',
      required: true
    },
    v_mvDestAccountName: {
      type: 'string',
      required: true
    },
    v_mvDestSubAccountID: {
      type: 'string',
      required: true
    },
    v_mvDestBankID: {
      type: 'string',
      required: true
    },
    v_mvDestTradingAccSeq: {
      type: 'string',
      required: true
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
      sails.log.info(prefix + 'Do withdraw from bank inputs::::::', inputs)
      let { v_mvDestTradingAccSeq, v_clientID, v_clientName, v_inputBankName, v_mvDestAccountName, v_mvDestBankAccountID, v_mvDestClientID, v_mvDestSubAccountID, v_mvDestBankID, v_subAccountID, v_Remark, v_Amount, v_Reference 
        ,V_HUB_mvBankId,V_HUB_inputBankName,V_HUB_mvDestAccountName,V_HUB_mvDestBankAccountID 
      } = inputs
      let resultAll = {}
      var resultCredit = await sails.helpers.ttl.doFundTransferNew.with({
        v_clientID: v_clientID,
        v_clientName: v_clientName,
        v_inputBankName: v_inputBankName,
        v_mvDestAccountName: v_mvDestAccountName,
        v_mvDestBankAccountID: v_mvDestBankAccountID,
        v_mvDestClientID: v_mvDestClientID,
        v_mvDestSubAccountID: v_mvDestSubAccountID,
        v_mvDestBankID: v_mvDestBankID,
        v_subAccountID: v_subAccountID,
        v_Remark: v_Remark,
        v_Amount: v_Amount,
        v_Reference: v_Reference,
        v_mvDestTradingAccSeq: v_mvDestTradingAccSeq
      });
      sails.log.error('doFundTransfer to SubX1 result::::::', resultCredit)
      if (resultCredit.errorCode == 'OLS0000') {
        var resultDebit = await sails.helpers.ttl.doWithdrawTransferNew.with({
          v_clientID: v_clientID,
          v_clientName: v_clientName,
          v_inputBankName: v_inputBankName,
          v_mvDestAccountName: v_mvDestAccountName,
          v_mvDestBankAccountID: v_mvDestBankAccountID,
          v_mvDestClientID: v_mvDestClientID,
          v_mvDestSubAccountID: v_mvDestSubAccountID,
          v_mvDestBankID: v_mvDestBankID,
          v_subAccountID: v_subAccountID,
          v_Remark: v_Remark,
          v_Amount: v_Amount,
          v_Reference: v_Reference,
          v_mvDestTradingAccSeq: v_mvDestTradingAccSeq,
          //06/11/2023 Bank account theo hub
          V_HUB_mvBankId :V_HUB_mvBankId,
          V_HUB_inputBankName :V_HUB_inputBankName,
          V_HUB_mvDestAccountName :V_HUB_mvDestAccountName,
          V_HUB_mvDestBankAccountID :V_HUB_mvDestBankAccountID,

          //06/11/2023 Bank account theo hub

        });
        sails.log.error('doWithdrawTransfer from SubX1::::::', resultDebit)
        if(resultDebit.errorCode == 'OLS0000') {
          resultAll.code = 0
          resultAll.message = resultDebit.message
          resultAll.dataCredit = resultCredit ? resultCredit : {}
          resultAll.dataDebit = resultDebit ? resultDebit : {}
        }else{
          resultAll.code = 2
          resultAll.message = resultDebit.message
          resultAll.dataCredit = resultCredit ? resultCredit : {}
          resultAll.dataDebit = resultDebit ? resultDebit : {}
        }
        
        return exits.success(resultAll);
      } else {

        resultAll.code = 1
        resultAll.message = resultCredit.message
        resultAll.dataCredit = resultCredit ? resultCredit : {}
        resultAll.dataDebit = resultDebit ? resultDebit : {}
        return exits.success(resultAll);
      }


    } catch (error) {
      sails.log.error(prefix + 'Do withdraw from bank Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
