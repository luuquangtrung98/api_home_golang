/**
 * Production environment settings
 * (sails.config.*)
 *
 * What you see below is a quick outline of the built-in settings you need
 * to configure your Sails app for production.  The configuration in this file
 * is only used in your production environment, i.e. when you lift your app using:
 *
 * ```
 * NODE_ENV=production node app
 * ```
 *
 * > If you're using git as a version control solution for your Sails app,
 * > this file WILL BE COMMITTED to your repository by default, unless you add
 * > it to your .gitignore file.  If your repository will be publicly viewable,
 * > don't add private/sensitive data (like API secrets / db passwords) to this file!
 *
 * For more best practices and tips, see:
 * https://sailsjs.com/docs/concepts/deployment
 */

module.exports = {

  /**************************************************************************
  *                                                                         *
  * Tell Sails what database(s) it should use in production.                *
  *                                                                         *
  * (https://sailsjs.com/config/datastores)                                 *
  *                                                                         *
  **************************************************************************/
  datastores: {

    /***************************************************************************
    *                                                                          *
    * Configure your default production database.                              *
    *                                                                          *
    * 1. Choose an adapter:                                                    *
    *    https://sailsjs.com/plugins/databases                                 *
    *                                                                          *
    * 2. Install it as a dependency of your Sails app.                         *
    *    (For example:  npm install sails-mysql --save)                        *
    *                                                                          *
    * 3. Then set it here (`adapter`), along with a connection URL (`url`)     *
    *    and any other, adapter-specific customizations.                       *
    *    (See https://sailsjs.com/config/datastores for help.)                 *
    *                                                                          *
    ***************************************************************************/
    default: {
      // adapter: 'sails-mysql',
      // url: 'mysql://user:password@host:port/database',
      //--------------------------------------------------------------------------
      //  /\   To avoid checking it in to version control, you might opt to set
      //  ||   sensitive credentials like `url` using an environment variable.
      //
      //  For example:
      //  ```
      //  sails_datastores__default__url=mysql://admin:myc00lpAssw2D@db.example.com:3306/my_prod_db
      //  ```
      //--------------------------------------------------------------------------

      /****************************************************************************
      *                                                                           *
      * More adapter-specific options                                             *
      *                                                                           *
      * > For example, for some hosted PostgreSQL providers (like Heroku), the    *
      * > extra `ssl: true` option is mandatory and must be provided.             *
      *                                                                           *
      * More info:                                                                *
      * https://sailsjs.com/config/datastores                                     *
      *                                                                           *
      ****************************************************************************/
      // ssl: true,

    },

  },



  models: {

    /***************************************************************************
    *                                                                          *
    * To help avoid accidents, Sails automatically sets the automigration      *
    * strategy to "safe" when your app lifts in production mode.               *
    * (This is just here as a reminder.)                                       *
    *                                                                          *
    * More info:                                                               *
    * https://sailsjs.com/docs/concepts/models-and-orm/model-settings#?migrate *
    *                                                                          *
    ***************************************************************************/
    migrate: 'safe',

    /***************************************************************************
    *                                                                          *
    * If, in production, this app has access to physical-layer CASCADE         *
    * constraints (e.g. PostgreSQL or MySQL), then set those up in the         *
    * database and uncomment this to disable Waterline's `cascadeOnDestroy`    *
    * polyfill.  (Otherwise, if you are using a databse like Mongo, you might  *
    * choose to keep this enabled.)                                            *
    *                                                                          *
    ***************************************************************************/
    // cascadeOnDestroy: false,

  },



  /**************************************************************************
  *                                                                         *
  * Always disable "shortcut" blueprint routes.                             *
  *                                                                         *
  * > You'll also want to disable any other blueprint routes if you are not *
  * > actually using them (e.g. "actions" and "rest") -- but you can do     *
  * > that in `config/blueprints.js`, since you'll want to disable them in  *
  * > all environments (not just in production.)                            *
  *                                                                         *
  ***************************************************************************/
  blueprints: {
    shortcuts: false,
  },



  /***************************************************************************
  *                                                                          *
  * Configure your security settings for production.                         *
  *                                                                          *
  * IMPORTANT:                                                               *
  * If web browsers will be communicating with your app, be sure that        *
  * you have CSRF protection enabled.  To do that, set `csrf: true` over     *
  * in the `config/security.js` file (not here), so that CSRF app can be     *
  * tested with CSRF protection turned on in development mode too.           *
  *                                                                          *
  ***************************************************************************/
  security: {

    /***************************************************************************
    *                                                                          *
    * If this app has CORS enabled (see `config/security.js`) with the         *
    * `allowCredentials` setting enabled, then you should uncomment the        *
    * `allowOrigins` whitelist below.  This sets which "origins" are allowed   *
    * to send cross-domain (CORS) requests to your Sails app.                  *
    *                                                                          *
    * > Replace "https://example.com" with the URL of your production server.  *
    * > Be sure to use the right protocol!  ("http://" vs. "https://")         *
    *                                                                          *
    ***************************************************************************/
    cors: {
      // allowOrigins: [
      //   'https://example.com',
      // ]
    },

  },



  /***************************************************************************
  *                                                                          *
  * Configure how your app handles sessions in production.                   *
  *                                                                          *
  * (https://sailsjs.com/config/session)                                     *
  *                                                                          *
  * > If you have disabled the "session" hook, then you can safely remove    *
  * > this section from your `config/env/production.js` file.                *
  *                                                                          *
  ***************************************************************************/
  session: {

    /***************************************************************************
    *                                                                          *
    * Production session store configuration.                                  *
    *                                                                          *
    * Uncomment the following lines to finish setting up a package called      *
    * "@sailshq/connect-redis" that will use Redis to handle session data.     *
    * This makes your app more scalable by allowing you to share sessions      *
    * across a cluster of multiple Sails/Node.js servers and/or processes.     *
    * (See http://bit.ly/redis-session-config for more info.)                  *
    *                                                                          *
    * > While @sailshq/connect-redis is a popular choice for Sails apps, many  *
    * > other compatible packages (like "connect-mongo") are available on NPM. *
    * > (For a full list, see https://sailsjs.com/plugins/sessions)            *
    *                                                                          *
    ***************************************************************************/
    // adapter: '@sailshq/connect-redis',
    // url: 'redis://user:password@localhost:6379/databasenumber',
    //--------------------------------------------------------------------------
    // /\   OR, to avoid checking it in to version control, you might opt to
    // ||   set sensitive credentials like this using an environment variable.
    //
    // For example:
    // ```
    // sails_session__url=redis://admin:myc00lpAssw2D@bigsquid.redistogo.com:9562/0
    // ```
    //
    //--------------------------------------------------------------------------



    /***************************************************************************
    *                                                                          *
    * Production configuration for the session ID cookie.                      *
    *                                                                          *
    * Tell browsers (or other user agents) to ensure that session ID cookies   *
    * are always transmitted via HTTPS, and that they expire 24 hours after    *
    * they are set.                                                            *
    *                                                                          *
    * Note that with `secure: true` set, session cookies will _not_ be         *
    * transmitted over unsecured (HTTP) connections. Also, for apps behind     *
    * proxies (like Heroku), the `trustProxy` setting under `http` must be     *
    * configured in order for `secure: true` to work.                          *
    *                                                                          *
    * > While you might want to increase or decrease the `maxAge` or provide   *
    * > other options, you should always set `secure: true` in production      *
    * > if the app is being served over HTTPS.                                 *
    *                                                                          *
    * Read more:                                                               *
    * https://sailsjs.com/config/session#?the-session-id-cookie                *
    *                                                                          *
    ***************************************************************************/
    cookie: {
      secure: true,
      maxAge: 24 * 60 * 60 * 1000,  // 24 hours
    },

  },



  /**************************************************************************
  *                                                                          *
  * Set up Socket.io for your production environment.                        *
  *                                                                          *
  * (https://sailsjs.com/config/sockets)                                     *
  *                                                                          *
  * > If you have disabled the "sockets" hook, then you can safely remove    *
  * > this section from your `config/env/production.js` file.                *
  *                                                                          *
  ***************************************************************************/
  sockets: {

    /***************************************************************************
    *                                                                          *
    * Uncomment the `onlyAllowOrigins` whitelist below to configure which      *
    * "origins" are allowed to open socket connections to your Sails app.      *
    *                                                                          *
    * > Replace "https://example.com" etc. with the URL(s) of your app.        *
    * > Be sure to use the right protocol!  ("http://" vs. "https://")         *
    *                                                                          *
    ***************************************************************************/
    onlyAllowOrigins: [
      'https://example.com',
      'https://staging.example.com',
    ],


    /***************************************************************************
    *                                                                          *
    * If you are deploying a cluster of multiple servers and/or processes,     *
    * then uncomment the following lines.  This tells Socket.io about a Redis  *
    * server it can use to help it deliver broadcasted socket messages.        *
    *                                                                          *
    * > Be sure a compatible version of @sailshq/socket.io-redis is installed! *
    * > (See https://sailsjs.com/config/sockets for the latest version info)   *
    *                                                                          *
    * (https://sailsjs.com/docs/concepts/deployment/scaling)                   *
    *                                                                          *
    ***************************************************************************/
    // adapter: '@sailshq/socket.io-redis',
    // url: 'redis://user:password@bigsquid.redistogo.com:9562/databasenumber',
    //--------------------------------------------------------------------------
    // /\   OR, to avoid checking it in to version control, you might opt to
    // ||   set sensitive credentials like this using an environment variable.
    //
    // For example:
    // ```
    // sails_sockets__url=redis://admin:myc00lpAssw2D@bigsquid.redistogo.com:9562/0
    // ```
    //--------------------------------------------------------------------------

  },



  /**************************************************************************
  *                                                                         *
  * Set the production log level.                                           *
  *                                                                         *
  * (https://sailsjs.com/config/log)                                        *
  *                                                                         *
  ***************************************************************************/
  log: {
    level: '*'
  },



  http: {

    /***************************************************************************
    *                                                                          *
    * The number of milliseconds to cache static assets in production.         *
    * (the "max-age" to include in the "Cache-Control" response header)        *
    *                                                                          *
    * If you are caching assets with a tool like Cloudflare, you may want to   *
    * reduce this considerably to allow more flexibility in purging the cache. *
    *                                                                          *
    ***************************************************************************/
    cache: 365.25 * 24 * 60 * 60 * 1000, // One year

    /***************************************************************************
    *                                                                          *
    * Proxy settings                                                           *
    *                                                                          *
    * If your app will be deployed behind a proxy/load balancer - for example, *
    * on a PaaS like Heroku - then uncomment the `trustProxy` setting below.   *
    * This tells Sails/Express how to interpret X-Forwarded headers.           *
    *                                                                          *
    * This setting is especially important if you are using secure cookies     *
    * (see the `cookies: secure` setting under `session` above) or if your app *
    * relies on knowing the original IP address that a request came from.      *
    *                                                                          *
    * (https://sailsjs.com/config/http)                                        *
    *                                                                          *
    ***************************************************************************/
    // trustProxy: true,

  },



  /**************************************************************************
  *                                                                         *
  * Lift the server on port 80.                                             *
  * (if deploying behind a proxy, or to a PaaS like Heroku or Deis, you     *
  * probably don't need to set a port here, because it is oftentimes        *
  * handled for you automatically.  If you are not sure if you need to set  *
  * this, just try deploying without setting it and see if it works.)       *
  *                                                                         *
  ***************************************************************************/
  // port: 1803, //port uat
  port: 3333, //port prod



  /**************************************************************************
  *                                                                         *
  * Configure an SSL certificate                                            *
  *                                                                         *
  * For the safety of your users' data, you should use SSL in production.   *
  * ...But in many cases, you may not actually want to set it up _here_.    *
  *                                                                         *
  * Normally, this setting is only relevant when running a single-process   *
  * deployment, with no proxy/load balancer in the mix.  But if, on the     *
  * other hand, you are using a PaaS like Heroku, you'll want to set up     *
  * SSL in your load balancer settings (usually somewhere in your hosting   *
  * provider's dashboard-- not here.)                                       *
  *                                                                         *
  * > For more information about configuring SSL in Sails, see:             *
  * > https://sailsjs.com/config/*#?sailsconfigssl                          *
  *                                                                         *
  **************************************************************************/
  ssl: undefined,

  //ssl: {
    //ca: require('fs').readFileSync(require('path').resolve(__dirname,'../ssl/my-gd-bundle.crt')),
    //key: require('fs').readFileSync(require('path').resolve(__dirname, '../ssl/private.key')),
    //cert: require('fs').readFileSync(require('path').resolve(__dirname, '../ssl/certificate.crt'))
  //},

  /**************************************************************************
  *                                                                         *
  * Production overrides for any custom settings specific to your app.      *
  * (for example, production credentials for 3rd party APIs like Stripe)    *
  *                                                                         *
  * > See config/custom.js for more info on how to configure these options. *
  *                                                                         *
  ***************************************************************************/
  custom: {
    RSA: {
      //KEY_FOLDER: 'RSA_KEY/UAT/TPB/',//UAT
      //KEY_FOLDER: 'RSA_KEY/PROD/TPB/',//PROD
      KEY_FOLDER: 'RSA_KEY/TEST/TPB/'//TEST
    },
    //URL_API_TTL: 'http://10.20.0.34:3443',//UAT
    URL_API_TTL: 'http://172.17.20.46:3443',//PROD
    SESSION_API_TTL: {
      token: '',
      //operatorID: 'LOCPT1',//UAT
      //password: '12345678',//UAT
      operatorID: 'MPON1',//PROD
      password: 'Mp15112022',//PROD
      tradingAccSeq: '1',
      investorTypeID: 'X',
      channelID: 'INT'
    },
    
    //URL_API_ECONTRACT:'http://10.11.1.47:7676/tps/FPTECONTRACTCREATE',//UAT
    URL_API_ECONTRACT:'https://tps-portal-web.tpbs.com.vn/gw/services/econtract/api/internal/tps/FPTECONTRACTCREATE',//PROD
    SESSION_API_ECONTRACT:{
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImlzc19lY29udHJhY3QiOiJXMVNxaDdtZjJETHZuS3lXbjZwcjRHR1FER1ZIYU5KeCJ9.eyJleHAiOjE5MTYyMzkwMjJ9.W11Ngeg84Yju59N-ims1iOb-oUz5_lK_a5PdilbsKvU',
    },
    REQUESTTIMEOUT_API_ECONTRACT:30000,//30s
    REQUEST_API_ECONTRACT: true,
    REQUEST_API_ECONTRACT_CRONJOB: true,
    //SENDMAIL_MP_CRON_TIME: '5 * * * * *', //1 phut chay 1 lan
    REQUEST_API_ECONTRACT_CRON_TIME: '* * * * *', 
    
    REQUESTTIMEOUT: 30000,//30s
    RETRY_TIMES_TTL: 1,
    IS_SEND_EMAIL: false,
    EMAIL_USER_SEND: 'YWxlcnRAdHBicy5jb20udm4=',
    EMAIL_PASSWORD_SEND: 'VHBzQDEyMzQ1=',
    EMAIL_LIST_RECEIVER: 'vinhnq@tpbs.com.vn',
    EMAIL_LIST_RECEIVER_OPERATOR: 'vinhnq@tpbs.com.vn',
    EMAIL_SUBJECT: 'Hệ thống Max Profit TPS',
    EMAIL_TEMPLATE_PATH: '/maxprofit/index.html',
    connections: {
      Oracle: {
        queueTimeout: 60000,
      },
      ORA:[
        {
          //user: 'HOSTPRE',
          //password: 'TpsHostpr3',
          user: 'HOSTDEV',
          password: 'HOSTDEV',
          connectString: '(DESCRIPTION=(ADDRESS_LIST=(ADDRESS=(PROTOCOL=TCP)(HOST=10.194.174.150)(PORT=1521)))(CONNECT_DATA=(SERVER=DEDICATED)(SERVICE_NAME=bondpdb)))',
          _enableStats: true,
          fetchArraySize: 100000,
          stmtCacheSize: 10000,
          maxRows: 100000,
          poolMax: 7,
          poolMin: 1,
          poolIncrement: 1,
          poolTimeout: 60,
          queueTimeout: 60000,
          poolAlias: 'internal_pool',
          DBNAME:"ORA_INTERNAL",
          enable:true
        },
        {
          user: 'DEVRO',
          password: 'Warningzone!8121',
          connectString: '(DESCRIPTION=(ADDRESS_LIST=(ADDRESS=(PROTOCOL=TCP)(HOST=10.48.102.10)(PORT=1521)))(CONNECT_DATA=(SERVER=DEDICATED)(SERVICE_NAME = FSSPRO)))',
          _enableStats: true,
          fetchArraySize: 1000,
          stmtCacheSize: 100,
          maxRows: 1000,
          poolMax: 7,
          poolMin: 1,
          poolIncrement: 1,
          poolTimeout: 60,
          queueTimeout: 60000,
          poolAlias: 'fss_pool',
          DBNAME:"ORA_FSS",
          enable: true
        }
      ],
      DB2: [
        {
          //connectString: 'DATABASE=HNX_FO;HOSTNAME=10.194.174.122;PORT=50000;PROTOCOL=TCPIP;UID=winvest;PWD=W1nve$t2020',//UAT
          connectString: 'DATABASE=R6FO;HOSTNAME=10.194.173.23;PORT=50000;PROTOCOL=TCPIP;UID=winvest;PWD=WInvEStR6Core202022',//PROD
          maxPool: 20,
          initPool: 2,
          timeOut: 10,
          enable:true,
          db:"FO",
        },
        {
          //connectString: 'DATABASE=HNX_BO;HOSTNAME=10.194.174.122;PORT=50000;PROTOCOL=TCPIP;UID=winvest;PWD=W1nve$t2020',//UAT
          connectString: 'DATABASE=R6BO;HOSTNAME=10.194.173.23;PORT=50000;PROTOCOL=TCPIP;UID=winvest;PWD=WInvEStR6Core202022',//PROD
          maxPool: 20,
          initPool: 2,
          timeOut: 10,
          enable:true,
          db:"BO",
        },
      ],
      SOAP: {
        URL: 'http://10.20.0.78:8082/service.asmx?WSDL'
      },
      SOAP_REPORT: {
        URL: 'http://172.17.20.151:6789/BDSService/BDSRptService.svc?wsdl', //UAT
      }

    },
    ISENABLEROUTES: {
      //setup de ben TPB goi thi enable : TPS
      //setup de ben EYEQTECH goi thi enable : EYEQTECH
      //setup de ben thu 3 goi qua TTL thi enable : TTL
      //setup moi truong dev thi enable all
      TTL: true,
      TPB: true,
      EYEQTECH: true,
      TPS: true,
      RSA: true,
      FPTPARTY: true,
      REPORT: true,
    },
    TTL_ISAUTOAPPROVE_OPENACC: 'N',// N: Auto Approval || Y: Not auto approval,
    REQUEST_KEEP_ALIVE: true,
    MAXPROFIT: {
      ACCOUNT_SEND_SMS: '',
      PASSWORD_SEND_SMS: '',
    },
    ISENABLE_CRONJOB: true,
    CRON_TIME_SCHEDULE: '0 */5 * * * *', //1 phut chay 1 lan


    //job send mail cảnh báo giao dịch pending mp 18h30
    SENDMAIL_MP_CRONJOB: true,
    //SENDMAIL_MP_CRON_TIME: '5 * * * * *', //1 phut chay 1 lan
    SENDMAIL_MP_CRON_TIME: ' 30 18 * * 1-5', //1 phut chay 1 lan
    EMAIL_LIST_RECEIVER_MP: 'trunglq@tpbs.com.vn',
    EMAIL_MP_TEMPLATE_PATH: '/maxprofit/sendmailmp.html',
    EMAIL_MP_SUBJECT: 'Cảnh báo MP lần 1 : Còn giao dịch MP trong ngày ',
    EMAIL1_MP_SUBJECT: ' chưa xử lý',
    IS_SEND_EMAIL_MP: true,
    TIME_SEND: '18',

    //job send mail cảnh báo giao dịch pending mp 19h30
    SENDMAIL_MP_CRONJOB_1930: true,
    //SENDMAIL_MP_CRON_TIME_1930: '5 * * * * *', //1 phut chay 1 lan
    SENDMAIL_MP_CRON_TIME_1930: ' 30 19 * * 1-5', //1 phut chay 1 lan
    EMAIL_MP_SUBJECT_1930: 'Cảnh báo MP lần 2 : Còn giao dịch MP trong ngày ',



    GET_LIST_BROKER_SALES_CRONJOB: true,
    GET_LIST_BROKER_SALES_CRON_TIME_SCHEDULE: '0 */5 * * * *', //1 phut chay 1 lan

    REPORT_FROM_PDF: {
      defaultFile: 'templates/file_templates/401.pdf',
    },

    // sendgridSecret: 'SG.fake.3e0Bn0qSQVnwb1E4qNPz9JZP5vLZYqjh7sn8S93oSHU',
    // stripeSecret: 'sk_prod__fake_Nfgh82401348jaDa3lkZ0d9Hm',
    //--------------------------------------------------------------------------
    // /\   OR, to avoid checking them in to version control, you might opt to
    // ||   set sensitive credentials like these using environment variables.
    //
    // For example:
    // ```
    // sendgridSecret=SG.fake.3e0Bn0qSQVnwb1E4qNPz9JZP5vLZYqjh7sn8S93oSHU
    // sails_custom__stripeSecret=sk_prod__fake_Nfgh82401348jaDa3lkZ0d9Hm
    // ```
    //--------------------------------------------------------------------------

    CHANGE_FORMAT_RESULT: ["/tps/GETLISTORDERENQUIRY", "/tps/GETTSFORDERHISTORYBYAEID", "/tps/GETLISTMP", "/tps/GETBROKERINFO", "/tps/GETACCOUNTINFO"
        , "/tps/GETLISTPSBSUBSCRIPTION", "/tps/GETINSTRUMENTIDBALANCE", "/tps/GETPSBMARGINCONTRACT","/tps/GETOPERATORCOMMISSION","/tps/GETNAV","/tps/getListBrokerSales"
      ,"/tps/GETALLCODELIST","/tps/TPSMPCONTRACT","/tps/TPSMPORDER","/tps/GETLISTCONTRACTFEE", "/tps/GETLISTBOND", "/tps/GETLISTBONDFILE", "/tps/TPSMPORDERBANK", "/tps/GETINVESTORSEMIR", "/tps/GETPORTFOLIOEMIR", "/tps/GETBONDCONTRACT", "/tps/GETBONDCONTRACTDETAIL", "/tps/BONDGETEXTENDDETAIL", "/tps/BONDGETORDERREQUEST", "/tps/BONDGETLIQUIDDETAIL", "/tps/BONDGETORDERDETAIL", "/tps/BONDUPDATEORDERCONFIRM","/tps/TPSCREATEMPCONTRACT"
      , "/tps/BONDGETCUSTOMER", "/tps/BONDGETGROUPSALEHOME", "/tps/BONDGETORDERDETAILHOME", "/tps/BONDGETORDERHOME", "/tps/BONDGETSALEINFO", "/tps/BONDGETSYSPARAMHOME"
      , "/tps/BONDGETUNITSALEHOME", "/tps/BONDGETSTATUSCONFIG", "/tps/BONDLOGINHOME","/tps/GETPARAMS","/tps/GETLISTMPHOME","/tps/SENDSMS","/tps/SendSMS","/tps/BONDEXECFRONT"
    
    ],
    
    
    //MPORDER QUA BANK
    URL_API_DOWITHDRAW_BANK: 'http://10.194.174.223:7676/ttl/DOWITHDRAWFROMBANK',//UAT
    //URL_API_DOWITHDRAW_BANK:'http://10.194.174.223:7777/ttl/DOWITHDRAWFROMBANK',//PROD
    REQUESTTIMEOUT_API_DOWITHDRAW_BANK: 30000,//30s
    REQUEST_API_DOWITHDRAW_BANK: false,

    //chuyển call dofuntransfer/dowithdrawtransfer qua apiinhouse
    URL_API_INHOUSE: 'http://10.194.174.223:7676/ttl/doWithdrawTransfer',//UAT
    //URL_API_INHOUSE:'http://172.17.20.46:7777/ttl/doWithdrawTransfer',//PROD
    REQUESTTIMEOUT_API_INHOUSE: 30000,//30s
    REQUEST_API_INHOUSE: false,
    FOLDER_FILE_ORDERMATCH: 'Report_Khoplenh/',
    REQUEST_CREATEFILE_ORDERMATCH_CRONJOB: false,
    //REQUEST_CREATEFILE_ORDERMATCH_CRON_TIME: '* * * * *'
    REQUEST_CREATEFILE_ORDERMATCH_CRON_TIME: '0 16 * * 1-5',//'0 16 * * 1-5',

    ACCOUNTCODE_TPB:'00038651342', // MAX PROFIT GỌI CẮT TIỀN TỪ BANK LIÊN KẾT // lên prod bỏ số 1 sau cùng
    ACCOUNTCODE_MP:'00038651632', // MAX PROFIT THANH TOÁN ĐÁO HẠN.// lên prod bỏ số 1 sau cùng


    //BOND-API-DTND
    BOND_API_ENDPOINT: "http://172.17.20.22/api/APIFront",
    BOND_API_USER: "bond_api_online",
    BOND_API_PASSWORD: "123TpsBond!@",
    BOND_PARAM_USER: "TPS",
    BOND_PARAM_CHANNEL: "ONLINE",
    BOND_PARAM_CHANNEL_HOME: "HOMETRADING",
    BOND_ENDPOINT: "http://172.17.20.22",

    WEBVIEWER_URL: 'https://tps-portal-web.tpbs.com.vn/download-file-bond-appendix',
    //WEBVIEWER_PATH_TEST: '/api_home/Report_Khoplenh/C199666_20221201_KQGD.pdf',
    IS_EXIST: true,
    WEBVIEWER_APPENDIX_URL: 'https://tps-portal-web.tpbs.com.vn/web-viewer-bond-appendix/',
    
    //trunglq: 21/08/2023 config send mail 
    URL_API_MAIL:"http://172.17.20.149:5007/v1/gateway-email/send-email-to-queue",
    EMAIL_TO:'locpt@tpbs.com.vn,trunglq@tpbs.com.vn,vinhnq@tpbs.com.vn,nhuntq@tpbs.com.vn,longlt@tpbs.com.vn,',
    TEMPLATE_MAIL_ID:'email_tps_db2_error',
    //trunglq: 21/08/2023 config send mail 
    
    
    
    
    //15/09/2023 update MP create hop dong khung mobile
    URL_VIEW_FILE_REPORT: "https://tps-portal-web.tpbs.com.vn/web-viewer-mp-contract/",
    REPORT_FROM_WORD: {
      folderTemplatesWord: 'C://templatesWord/',
      folderResultPDF: 'MPCONTRACT_VIEW/PreviewMPCONTRACT/',
      folderResultPDF_MPORDER: 'MPORDER_VIEW/',
      folderResultPDF_MPCONTRACT: 'MPCONTRACT_VIEW/PreviewMPCONTRACT/',
      defaultFile: 'MPCONTRACT_VIEW/401.pdf',
      folderResultPDF_EV: 'C://eVOTING_INVITE/',
      folderReceiveFileMpcontractEcontract: 'MPCONTRACT_VIEW/ConfirmMPCONTRACT/',
    },

    URL_API_MAIL_MP:"http://172.17.20.149:5007/v1/gateway-email/send-email-to-queue",
    URL_API_REPORT:"http://172.17.20.151:6969/web-api/CREATE_REPORT", //PROD
    URL_API_REPORT_MPORDER: "http://172.17.20.151:6969/web-api/CREATE_REPORT_CUSTOM_FILEPATH", //UAT
    //15/09/2023 update MP create hop dong khung mobile
    
    //PROMOTION
    PROMOTION:{
      folderResultPDF_PROMOTION:'File_promotion/',
      defaultFile:'File_promotion/defaultFile.pdf',
    },
     URL_API_TPS_NEW: 'https://api-mo-inhouse.tpbs.com.vn',//PRO
  },



};
