var path = require('path')
var connectDB2 = require(path.resolve(__dirname, './connectDB2.js'));
var pool={}
module.exports.setPool = function setPool(poolPara,database) {
  pool[database] = poolPara
}
module.exports.query = async function query(sql, bindParams, DATABASE) {
  return new Promise(function (resolve, reject) {
    try {
      if (!pool[DATABASE]) {
        reject(new Error('No connection pool'));
      } else {
        //let conn = pool
        var conn
        try {
          // let conn = await connectDb2.openConnection(pool);

          for (var attributename in bindParams) {
            //  sails.log.error('óc chó==================================:::', attributename, bindParams[attributename])
            if (attributename == "LIMIT") {
              if (bindParams[attributename] ==0){
                sql = sql.split("'"+'$' + attributename + "'").join("COUNT(*) OVER()");
              }
              else{
                sql = sql.split('$' + attributename).join(bindParams[attributename].toString());
              }
            }
            else {
              sql = sql.split('$' + attributename).join(bindParams[attributename].toString());
            }
          }
          sails.log.info('DBService2.query sql:::', sql)

          try {
            let conectionstring = sails.config.custom.connections.DB2.filter(function (creature) {
              return creature.db == DATABASE
            })
            conn = pool[DATABASE].openSync(conectionstring[0].connectString);
          } catch (error) {
            sails.log.error("DBService2.query ::::::Unable to open connection,", error);
            reject(error);
          }
          if (conn) {
            conn.query(sql, function (err1, rows) {
              if (err1) {
                sails.log.error("DBService2.query:::::conn.query err,", err1);
                var errCloseSync = conn.closeSync(); // RETURN DB CONNECTION TO POOL.
                if (errCloseSync) {
                  sails.log.error("DBService2.query::::::Error while closing connection,", errCloseSync);
                  reject(errCloseSync);
                }
                reject(err1);
              }
              else {
                var errCloseSync = conn.closeSync(); // RETURN DB CONNECTION TO POOL.
                if (errCloseSync) {
                  sails.log.error("DBService2.query::::::Error while closing connection,..", errCloseSync);
                  reject(errCloseSync);
                }
                rows.forEach(e => {
                  Object.entries(e).forEach(([key, value]) => {
                    if (value) {
                      e[key] = value.toString().trim()
                    }
                  })
                })
                resolve(rows);
              }
            })
          } else {
            reject(new Error('cannot open pool'));
          }
        } catch (err) {
          sails.log.error("DBService2.query::::::Unable to open err,", err);
          // conn.close();
          reject(err);
        }
      }
    } catch (e) {
      sails.log.error('DBService2.query', sql, 'bindParams', bindParams, 'error', e)
      reject(e)
    }
  });
}









