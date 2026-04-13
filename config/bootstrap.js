/**
 * Seed Function
 * (sails.config.bootstrap)
 *
 * A function that runs just before your Sails app gets lifted.
 * > Need more flexibility?  You can also create a hook.
 *
 * For more information on seeding your app with fake data, check out:
 * https://sailsjs.com/config/bootstrap
 */
var path = require('path')
var connectOra = require(path.resolve(__dirname, '../api/business/connectOraDb.js'));
var DBService = require(path.resolve(__dirname, '../api/business/DBService.js'));

var connectDB2 = require(path.resolve(__dirname, '../api/business/connectDB2.js'));
var DB2Service = require(path.resolve(__dirname, '../api/business/DB2Service.js'));

var connectSOAP = require(path.resolve(__dirname, '../api/business/connectSOAP.js'));
var SOAPService = require(path.resolve(__dirname, '../api/business/SOAPService.js'));
var cron = require('cron');

module.exports.bootstrap = async function (cb) {

  // By convention, this is a good place to set up fake data during development.
  //
  // For example:
  // ```
  // // Set up fake development data (or if we already have some, avast)
  // if (await User.count() > 0) {
  //   return;
  // }
  //
  // await User.createEach([
  //   { emailAddress: 'ry@example.com', fullName: 'Ryan Dahl', },
  //   { emailAddress: 'rachael@example.com', fullName: 'Rachael Shaw', },
  //   // etc.
  // ]);
  // ```


  sails.on('lifted', async function () {

    try {
      sails.log.info('initialise connection Oracle pool');
      let list_arr_ORA = sails.config.custom.connections.ORA;
      let promises = list_arr_ORA.map(async e => {
        if (e.enable == true) {
          var poolOra = await connectOra.createPool(e);
          await DBService.setPool(poolOra, e.DBNAME);
          sails.log.info('connection pool Oracle created!!!!!!!!!!!!!!!!!!!!!', e);
        }
      });
    
      await Promise.all(promises);
      await sails.helpers.bps.loadAllFocmdcode();
    } catch (err) {
      sails.log.error('Error occurred creating database connection pool.:', err);
      sails.log.error('Exiting process');
      process.exit(1);
    }

    
    try {
      sails.log.info('initialise connection SOAP client');
      var client = await connectSOAP.createClient(sails.config.custom.connections.SOAP);
      await SOAPService.setClient(client);
      sails.log.info('connection SOAP client created!!!!!!!!!!!!!!!!!!!!!');
    } catch (err) {
      sails.log.error('Error occurred creating database connection SOAP client.:', err);
      sails.log.error('Exiting process');
      process.exit(1);
    }
    
/*
    //loop tạo pool DB2     
    try {
      let list_arr =sails.config.custom.connections.DB2
      list_arr.forEach(async e => {
        if (e.enable ==true){
          let poolDB2 = await connectDB2.createPool(e);
          await DB2Service.setPool(poolDB2,e.db);
          sails.log.info('connection pool DB2 created!!!!!!!!!!!!!!!!!!!!!: ',e);
        }
      })
    } catch (err) {
      sails.log.error('Error occurred loop config creating database DB2 connection pool.:', err);
      sails.log.error('Exiting process');
      process.exit(1);
    }

*/
    

    let { SESSION_API_TTL, GET_LIST_BROKER_SALES_CRONJOB, GET_LIST_BROKER_SALES_CRON_TIME_SCHEDULE,REQUEST_API_ECONTRACT_CRONJOB ,REQUEST_API_ECONTRACT_CRON_TIME} = sails.config.custom
    
    
    
    
    try {

      var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
    } catch (err) {
      sails.log.error('Error occurred bondGetAccessToken:', err);
      sails.log.error('Exiting process');
      process.exit(1);
    }
    // job sync promotion to core fss
    const jobs = [];
    try {
        const job = new cron.CronJob({
          cronTime: '0 */5 16-21 * * MON-FRI',
          onTick: async function () {
            sails.log.warn('Run cronjob ', 'SYNC_PROMOTION')
            await sails.helpers.tps.cronAlert({"CRONNAME":"SYNC_PROMOTION"});
          },
          start: true,
          timeZone: 'Asia/Ho_Chi_Minh' // Lưu ý set lại time zone cho đúng 
        });
        job.start()
        jobs.push(job); // Thêm công việc vào mảng
        sails.log.info('Run cronjob ', 'SYNC_PROMOTION' + ' Start Success...')
      } catch (error) {
        sails.log.error('Run cronjob ', 'SYNC_PROMOTION' + ' error', error);
        process.exit(1);
      }
  });

  cb();

};
