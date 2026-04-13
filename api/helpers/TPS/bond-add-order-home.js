var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));

module.exports = {
    friendlyName: "Get report total nav by term home",

    description: "",

    inputs: {
        bond_code: {
            type: 'string',
            required: true,
        },
        date: {
            type: 'string',
            required: true,
        },
        date_money: {
            type: 'string',
            required: true,
        },
        first_coupon_date: {
            type: 'string',
            required: true,
        },
        customer_id: {
            type: 'string',
            required: true,
        },
        total: {
            type: 'string',
            required: true,
        },
        due_date: {
            type: 'string',
            required: true,
        },
        type_cal: {
            type: 'string',
            required: true,
        },
        keep_all: {
            type: 'string',
            required: true,
        },
        trans_type: {
            type: 'string',
            required: true,
        },
        cal_from_date_money: {
            type: 'string',
            required: true,
        },
        term_type: {
            type: 'string',
            required: true,
        },
        policy_id: {
            type: 'string',
            required: true,
        },
        userBroker: {
            type: 'string',
            required: true,
        },
    },

    exits: {},
    fn: async function (inputs, exits) {
        let { BOND_API_ENDPOINT, BOND_PARAM_USER, BOND_PARAM_CHANNEL } = sails.config.custom;
        let { bond_code, date, date_money, first_coupon_date, customer_id, total, due_date, type_cal, keep_all, trans_type, cal_from_date_money, term_type, policy_id, userBroker } = inputs
        try {
            sails.log.info(prefix + "Get report total nav by term home inputs::::::", inputs);

            var accessToken = await DBService.getBondApiToken();

            if (!accessToken) {
                var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
                if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                    accessToken = resultAccessToken.DT;
                }
            }

            let dataRequest = {
                user: userBroker,
                channel: BOND_PARAM_CHANNEL,
                data: {
                    cmd: "GET_REPORT_TOTAL_NAV_BY_TERM_HOME",
                    param: {
                        "C_DATE": date, // Ngày nhận CN
                        "C_BOND_PACK": bond_code, // Mã TP
                        "C_DATE_MONEY": date_money, // Ngày nộp tiền
                        "C_FIRST_COUPON_DATE": first_coupon_date, // Ngày tính lãi kỳ đầu     (GET_BOND_FOR_ORDER_HOME.NGAYKYDAU)
                        "C_CUS_CODE": customer_id, // Mã KH
                        "C_TOTAL": total, // Giá trị đầu tư
                        "C_DUE_DATE": due_date, // Ngày CN                  (GET_CAL_INTEREST_HOME.NGAYKETTHUCKYDAUTU)
                        "C_TYPE_CAL": type_cal, // Cách tính giá            (GET_TERM_BY_BOND_PACK_HOME.C_CAL_PRICE)
                        "C_KEEP_ALL": keep_all, // Chuyển quyền             (GET_TERM_BY_BOND_PACK_HOME.C_CHANGE_OWNER)
                        "C_SECONDARY": trans_type, // Loại giao dịch           (GET_BOND_FOR_ORDER_HOME.THUCAP)
                        "C_CAL_FROM_DATE_MONEY": cal_from_date_money, // Ngày bắt đầu kỳ đầu tư   (GET_TERM_BY_BOND_PACK_HOME.C_CAL_FROM_MONEY_DATE)
                        "C_ID_SALE": "", // Mã sale                  [OPTION: Nếu null sẽ mặc định theo home trading code]
                        "C_TERM_TYPE": term_type, // Hình thức đầu tư:        (Chọn tại GET_SYS_PARAM)
                        "C_POLICY_ID": policy_id // Mã kỳ hạn
                    }
                }
            }

            let reqData = { url: BOND_API_ENDPOINT, token: accessToken, data: dataRequest };
            var result = await sails.helpers.tps.callPostRequestApi.with(reqData);
            if (result.ERR_CODE == 401) {
                var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
                if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                    accessToken = resultAccessToken.DT;
                }
                reqData = { url: BOND_API_ENDPOINT, token: accessToken, data: dataRequest };
                result = await sails.helpers.tps.callPostRequestApi.with(reqData);
            }
            sails.log.warn('result', result);
            // let newResult;
            sails.log.warn('result 1', result);
            return exits.success(result);
        } catch (error) {
            sails.log.error('Get report total nav by term home exception ::::', BOND_API_ENDPOINT, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
