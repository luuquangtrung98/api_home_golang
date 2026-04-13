
const nodemailer = require("nodemailer");
var handlebars = require('handlebars');
var fs = require('fs');
var readHTMLFile = function (path, callback) {
  fs.readFile(path, { encoding: 'utf-8' }, function (err, html) {
    if (err) {
      throw err;
      callback(err);
    }
    else {
      callback(null, html);
    }
  });
};
module.exports = {


  friendlyName: 'Send single email',


  description: '',


  inputs: {
    errorCode: {
      type: 'string',
      required: false
    },
    errorMessage: {
      type: 'string',
      required: false
    },
    data: {
      type: 'ref'
    },
    url: {
      type: 'string'
    },
    isOperator: {
      type: 'boolean',
      defaultsTo: false
    },

    TRADEDATE: {
      type: 'string',
      required: true
    },

    SL: {
      type: 'number',
      required: true
    },
    TIMESEND:{
      type:'string',
      required:true
    }
    
  },


  exits: {

  },


  fn: async function (inputs, exits) {
    try {
      // Generate test SMTP service account from ethereal.email
      // Only needed if you don't have a real mail account for testing
      // let testAccount = await nodemailer.createTestAccount();
      sails.log.info('Send single email inputs::::::', inputs)
      let { errorCode, errorMessage, data, url, isOperator,TRADEDATE ,SL,TIMESEND} = inputs
      let { EMAIL_USER_SEND, EMAIL_PASSWORD_SEND, EMAIL_LIST_RECEIVER_MP, IS_SEND_EMAIL_MP, EMAIL_LIST_RECEIVER_OPERATOR, EMAIL_MP_SUBJECT,EMAIL1_MP_SUBJECT, EMAIL_MP_TEMPLATE_PATH,EMAIL_MP_SUBJECT_1930,TIME_SEND } = sails.config.custom
      if (!IS_SEND_EMAIL_MP) {
        sails.log.warn('No Send email by config')
        return exits.success({
          errorCode: 'OLS0000',
          errorMessage: ''
        });
      }
      // create reusable transporter object using the default SMTP transport
      /*
      let transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false, // true for 465, false for other ports
        auth: {
          user: testAccount.user, // generated ethereal user
          pass: testAccount.pass, // generated ethereal password
        },
      });*/
      let EMAIL_USER_SEND_BUFFER = Buffer.from(EMAIL_USER_SEND, 'base64');
      let EMAIL_USER_SEND_DECODE = EMAIL_USER_SEND_BUFFER.toString('ascii');

      let EMAIL_PASSWORD_SEND_BUFFER = Buffer.from(EMAIL_PASSWORD_SEND, 'base64');
      let EMAIL_PASSWORD_SEND_DECODE = EMAIL_PASSWORD_SEND_BUFFER.toString('ascii');

      let transporter = nodemailer.createTransport({
        host: "smtp.office365.com",
        port: 587,
        secure: false,
        tls: { ciphers: 'SSLv3' },
        auth: {
          user: EMAIL_USER_SEND_DECODE,
          pass: EMAIL_PASSWORD_SEND_DECODE
        }
      });

      readHTMLFile(__dirname + '/../../templates' + EMAIL_MP_TEMPLATE_PATH, async function (err, html) {
        if (err) {
          sails.log.error('Send single email - readHTMLFile error:::::', err)
          let resultReadHTMLFile = await sails.helpers.formatExceptionError(err)
          return exits.success(resultReadHTMLFile);
        }
        var template = handlebars.compile(html);
        var replacements = {
          P_URL: url,
          P_TRADEDATE: TRADEDATE,
          P_SL: SL,
          //P_DATA: typeof data === 'object' ? JSON.stringify(data) : data

        };
        var htmlToSend = template(replacements);
        // send mail with defined transport object
        let mailOptions = {
          from: EMAIL_USER_SEND_DECODE, // sender address
          to: isOperator ? EMAIL_LIST_RECEIVER_OPERATOR : EMAIL_LIST_RECEIVER_MP, // list of receivers
          subject: TIMESEND == TIME_SEND ?EMAIL_MP_SUBJECT :EMAIL_MP_SUBJECT_1930 + TRADEDATE +EMAIL1_MP_SUBJECT, // Subject line
          html: htmlToSend
        }
        await transporter.sendMail(mailOptions, async (error, info) => {
          if (error) {
            sails.log.error('Send single email - sendMail error:::::', error)
            let resultSendMail = await sails.helpers.formatExceptionError(error)
            return exits.success(resultSendMail);
          } else {
            sails.log.info('Send single email result:::::', info)
            return exits.success({
              errorCode: 'OLS0000',
              errorMessage: ''
            });
          }
        });


      })
    } catch (error) {
      sails.log.error('Send single email exception:::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success(resultException);
    }
  }


};

