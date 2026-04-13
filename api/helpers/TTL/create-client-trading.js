
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
module.exports = {


  friendlyName: 'Create client trading',


  description: '',


  inputs: {
    v_firstName: {
      type: 'string',
      required: true
    },
    v_birthday: {
      type: 'string',
      required: true
    },
    v_sex: {
      type: 'string',
      required: true
    },
    v_typeID: {
      type: 'string',
      required: false
    },
    v_numberID: {
      type: 'string',
      required: true
    },
    v_dateIssue: {
      type: 'string',
      required: true
    },
    v_expiredDateIssue: {
      type: 'string',
      required: true
    },
    v_cityIssue: {
      type: 'string',
      required: false
    },
    v_address: {
      type: 'string',
      required: true
    },
    v_mobile: {
      type: 'string',
      required: true
    },
    v_email: {
      type: 'string',
      required: true
    },
    v_bankList: {
      type: 'ref',
      required: true
    },
    v_fileValue: {
      type: 'string',
      required: true
    },
    v_fileName: {
      type: 'string',
      required: true
    },
    v_placeIssue: {
      type: 'string',
      required: false
    },
    v_nationID: {
      type: 'string',
      required: true
    },
    v_isBondAccount: {
      type: 'string',
      required: false,
      defaultTo: 'N'
    },
    v_autoAdvance: {
      type: 'string',
      required: false,
      defaultTo: 'N'
    },
    /*
    v_introducerName: {
      type: 'string',
      required: false
    },
    v_introducerPhone: {
      type: 'string',
      required: false
    },*/
    v_isSMSnoti: {
      type: 'string',
      required: false,
      defaultTo: 'N'
    },
    v_isEMAILnoti: {
      type: 'string',
      required: false,
      defaultTo: 'N'
    },
    v_aeID: {
      type: 'string',
      required: false,
      defaultsTo: 'COMPANY'
    },
    v_clientIntroducer: {
      type: 'string',
      required: false
    },
    v_isMarginAccount: {
      type: 'string',
      required: false,
      defaultTo: 'N'
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {
      sails.log.info(prefix + 'Create client trading inputs::::::', inputs)
      let { TTL_ISAUTOAPPROVE_OPENACC } = sails.config.custom
      let { v_firstName, v_birthday, v_sex, v_typeID, v_numberID, v_dateIssue, v_expiredDateIssue, v_cityIssue, v_address, v_mobile, v_email,
        v_fileValue, v_fileName, v_placeIssue, v_nationID, v_clientIntroducer, v_isBondAccount, v_autoAdvance, v_bankList,
        v_isSMSnoti, v_isEMAILnoti, v_aeID, v_isMarginAccount } = inputs
      let p_isSMSnoti = v_isSMSnoti == 'Y' ? 'S,' : ''
      let p_isEMAILnoti = v_isEMAILnoti == 'Y' ? 'M,' : ''
      let p_listEnableNotification = p_isSMSnoti + p_isEMAILnoti
      let p_listRegisServices = ["X"]
      if (v_isMarginAccount == 'Y') p_listRegisServices.push('M')
      let url_api = urlApi.TTL.CREATE_CLIENT_TRADING
      let body = {
        firstName: v_firstName,
        birthday: v_birthday,
        sex: v_sex,
        typeID: v_typeID,
        numberID: v_numberID,
        dateIssue: v_dateIssue,
        expiredDateIssue: v_expiredDateIssue,
        cityIssue: v_cityIssue,
        address: v_address,
        mobile: v_mobile,
        email: v_email,
        bankList: v_bankList,
        /*
        [
            {
          "bankID": "TECH",
          "bankName": "Techcombank",
          "bankAcID": "432423423432",
          "bankPlaceIssue": "Hà Nam"
        }
        ],*/
        enableFinbase: v_isBondAccount,//tk trai phieu  (Y,N)
        aeID: v_aeID,
        existAgent: false,
        clientIntroducer: v_clientIntroducer,
        branch: "00",
        registrationType: "1",
        listRegisServices: p_listRegisServices,// "X": if want open sub X, "M": if want open both X and M
        enableAutoAdvance: v_autoAdvance,//ung truoc (Y,N)
        listEnableNotification: p_listEnableNotification.substring(0, p_listEnableNotification.length - 1), //thong bao sms
        fileValue: v_fileValue,
        fileName: v_fileName,
        description: "SIGN;IDCard_Front;IDCard_Back",
        clientLanguage: "V",
        countryOfResidence: "VN",
        placeIssue: v_placeIssue,
        nationID: v_nationID,
        branchID: "00",
        street: "",
        city: "",
        agentInfo: {
          agentTitle: "",
          firstName: "",
          typeID: "",
          numberID: "",
          placeIssue: "",
          dateIssue: "",
          expiredDateIssue: "",
          sex: "",
          mobile: "",
          email: "",
          address: "",
          sagentAttorney: ""
        },
        isApproval: TTL_ISAUTOAPPROVE_OPENACC,// N: Auto Approval || Y: Not auto approval
        language: "vi_VN"
      }
      var result = await sails.helpers.ttl.preCallApi(url_api, body);
      sails.log.warn(prefix + 'Create client trading result::::::', result)
      return exits.success(result);
    } catch (error) {
      sails.log.error(prefix + 'Create client trading exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
    // All done.

  }


};
