
var prefix = 'Helper TTL === '
var path = require('path')
var urlApi = require(path.resolve(__dirname, '../../const/urlApi.js'));
var functionName = require(path.resolve(__dirname, '../../const/functionName.js'));
let dataChild = [];

let relation = []
function convertData(tempData) {
  tempData.map((item) => {
      let tmp = {
          child: item.id,
          parent: item.truong_team
      }
      relation.push(tmp)
      if (item.children.length > 0) convertData(item.children)
  })
}

function getChild(arrID) {
  let tmpdata = []
  arrID.map((item) => {
      tmpdata = relation.map((tmp) => {
          return tmp.parent == item ? tmp.child : null
      })
      tmpdata = tmpdata.filter(item => item != null);
      dataChild =  dataChild.concat(tmpdata) 
      getChild(tmpdata)
  })
  dataChild = Array.from(new Set(dataChild));
}

function getListChild(parentId,data) {
  relation =[]
  convertData(data)
  dataChild =[]
  let parent = []
  dataChild.push(parentId)
  parent.push(parentId)
  getChild(parent)
  return dataChild
}
module.exports = {


  friendlyName: 'GET TSFORDERHISTORY FROM LIST AEID',


  description: '',


  inputs: {
    data: {
      type: 'ref',
      required: true,
      //maxLength:2
    },
    operator: {
      type: 'string',
      required: false,
    },
    options: {
      type: 'ref',
      required: true,
      //maxLength:2
    },
  },

  exits: {

  },
  fn: async function (inputs, exits) {
    try {

      let { options, data, operator } = inputs
      options = options || {};
      var ID_KEY = options.idKey || 'id';
      var PARENT_KEY = options.parentKey || 'parent';
      var CHILDREN_KEY = options.childrenKey || 'children';

      var tree = [],
        childrenOf = {};
      var item, id, parentId, itemnew;

      for (var i = 0, length = data.length; i < length; i++) {

        item = data[i];
        // item.properties = {
        //   name: data[i].OPERATORNAME
        // }
        item.version = data[i].VERSION
        delete item["updatedAt"]
        delete item["createdAt"]
        delete item["SHORTCUT"]
        delete item["LEV"]
        delete item["TLID"]
        delete item["USERID"]
        delete item["MODCODE"]
        id = item[ID_KEY];
        parentId = item[PARENT_KEY] || null;
        // every item may have children
        childrenOf[id] = childrenOf[id] || [];
        // init its children
        item[CHILDREN_KEY] = childrenOf[id];
        if (parentId != null) {
          const entries = Object.entries(item);

          item = Object.fromEntries(
            entries.map(([key, value]) => {
              return [key.toLowerCase(), value];
            }),
          );
          // init its parent's children object
          childrenOf[parentId] = childrenOf[parentId] || [];
          // push it into its parent's children object
          childrenOf[parentId].push(item);
        } else {
          const entries = Object.entries(item);

          item = Object.fromEntries(
            entries.map(([key, value]) => {
              return [key.toLowerCase(), value];
            }),
          );
          // if (item.ID == operator || item.TRUONG_TEAM == operator) {
          //   itemnew.child = item.ID
          // }

          tree.push(item);
        }
      };

      var tree_all
      tree_all =getListChild(operator,tree)



      return exits.success(tree_all);
    } catch (error) {
      sails.log.error(prefix + 'Get AEID detail Exception::::::', error)
      let resultException = await sails.helpers.formatExceptionError(error)
      return exits.success([]);
    }
    // All done.

  },
};
