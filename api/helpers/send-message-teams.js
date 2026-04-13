

module.exports = {


  friendlyName: 'Send message teams',


  description: '',


  inputs: {
    summary: {
      type: 'string',
      required: false,
      defaultsTo: 'Log core'
    },
    title: {
      type: 'string',
      required: false,
      defaultsTo: 'TPS - Function chậm'
    },
    data: {
      type: 'string',
      required: true,
    },
    WEBHOOK_URL_TEAMS: {
      type: 'string',
      required: true
    }
  },


  exits: {

  },


  fn: async function (inputs, exits) {
    try {
      let { summary, title, errorCode, errorMessage, data, WEBHOOK_URL_TEAMS } = inputs
      sails.log.error("data: ", data)
      const card = {
        '@type': 'MessageCard',
        '@context': 'http://schema.org/extensions',
        'themeColor': "0072C6", // light blue
        summary: summary,
        sections: [
          {
            activityTitle: title,
          },
        ],
      };
      let mini_sections = {
          "type": "TextBlock",
          "text": data,
          "wrap": true
        }
      card.sections.push(mini_sections)
      console.log("card: ",card);
      var response = await sails.helpers.callRequestApi(WEBHOOK_URL_TEAMS, card);
      return exits.success(response);
      // All done.
    } catch (error) {
      sails.log.error('Send message teams exception:::::', error)
      return exits.success(error);
    }

  }
};

