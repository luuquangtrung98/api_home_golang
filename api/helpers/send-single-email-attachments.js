const nodemailer = require("nodemailer");
var handlebars = require("handlebars");
var fs = require("fs");
var readHTMLFile = function (path, callback) {
  fs.readFile(path, { encoding: "utf-8" }, function (err, html) {
    if (err) {
      throw err;
      callback(err);
    } else {
      callback(null, html);
    }
  });
};
module.exports = {
  friendlyName: "send-single-email-attachments",

  description: "",

  inputs: {
    FILENAME: {
      type: "string",
    },
    EMAIL_RECEIVER: {
      type: "string",
    },
    SUBJECT: {
      type: "string"
    },
    REPLACEMENTS: {
      type: "json"
    },
    PATH_FILE_ATT: {
      type: "string",
    },
  },

  exits: {},

  fn: async function (inputs, exits) {
    try {
      // Generate test SMTP service account from ethereal.email
      // Only needed if you don't have a real mail account for testing
      // let testAccount = await nodemailer.createTestAccount();
      sails.log.info("send-single-email-attachments inputs::::::", inputs);
      let { FILENAME, EMAIL_RECEIVER, SUBJECT, REPLACEMENTS, PATH_FILE_ATT } = inputs;
      let { EMAIL_USER_SEND, EMAIL_PASSWORD_SEND,} = sails.config.custom;

      // if (!IS_SEND_EMAIL_BANKACCOUNT_REGISTERED) {
      //   sails.log.warn("No Send email by config");
      //   return exits.success({
      //     errorCode: 0,
      //     errorMessage: "",
      //   });
      // }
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
      let EMAIL_USER_SEND_BUFFER = Buffer.from(
        EMAIL_USER_SEND,
        "base64"
      );
      let EMAIL_USER_SEND_DECODE = EMAIL_USER_SEND_BUFFER.toString("ascii");

      let EMAIL_PASSWORD_SEND_BUFFER = Buffer.from(
        EMAIL_PASSWORD_SEND,
        "base64"
      );
      let EMAIL_PASSWORD_SEND_DECODE =
        EMAIL_PASSWORD_SEND_BUFFER.toString("ascii");

      let transporter = nodemailer.createTransport({
        host: "smtp.office365.com",
        port: 587,
        secure: false,
        tls: { ciphers: "SSLv3" },
        auth: {
          user: EMAIL_USER_SEND_DECODE,
          pass: EMAIL_PASSWORD_SEND_DECODE,
        },
      });
      let path_file = "/../../templates/ordermatch_sendmail";
      readHTMLFile(
        __dirname + path_file + `/saved_resource.html`,
        async function (err, html) {
          if (err) {
            sails.log.error("send-single-email-attachments - readHTMLFile error:::::", err);
            let resultReadHTMLFile = await sails.helpers.formatExceptionError(
              err
            );
            return exits.success(resultReadHTMLFile);
          }
          var template = handlebars.compile(html);
          var replacements = {
            P_CLIENTID: CLIENTID,
            P_CLIENTNAME: CLIENTNAME,
            P_BANKACCOUNT: BANKACCOUNT,
            P_DATE: DATE,
          };
          var htmlToSend = template(REPLACEMENTS);
          // send mail with defined transport object
          let mailOptions = {
            from: EMAIL_USER_SEND_DECODE, // sender address
            to: EMAIL_RECEIVER, // list of receivers
            subject: SUBJECT, // Subject line
            html: htmlToSend,
            attachments: [
              {
                filename: FILENAME, // <= Here: made sure file name match
                path: PATH_FILE_ATT,
                contentType: "application/pdf",
              },
            ],
          };
          await transporter.sendMail(mailOptions, async (error, info) => {
            if (error) {
              sails.log.error("send-single-email-attachments - sendMail error:::::", error);
              let resultSendMail = await sails.helpers.formatExceptionError(
                error
              );
              return exits.success(resultSendMail);
            } else {
              sails.log.info("send-single-email-attachments result:::::", info);
              return exits.success({
                errorCode: 0,
                errorMessage: "",
              });
            }
          });
        }
      );
    } catch (error) {
      sails.log.error("send-single-email-attachments exception:::::", error);
      let resultException = await sails.helpers.formatExceptionError(error);
      return exits.success(resultException);
    }
  },
};
