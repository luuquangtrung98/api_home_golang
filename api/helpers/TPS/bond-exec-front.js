var prefix = "Helper TPS === ";
var path = require('path');
var DBService = require(path.resolve(__dirname, '../../business/DBService.js'));
let { BOND_API_ENDPOINT, BOND_PARAM_CHANNEL } = sails.config.custom;

var listMapingParam = {
    LIST_DEAL_INFORMATION: {//4.3. Danh sách hợp đồng yêu cầu
        cmd: "GET_DEAL_INFORMATION_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            bond_code: {
                type: 'string',
                paramName: 'C_BOND_ID'
            },
            customer_id: {
                type: 'string',
                paramName: 'C_CUS_CODE'
            },
            customer_idcode: {
                type: 'string',
                paramName: 'C_CSKH'
            },
            payment_date_from: {
                type: 'string',
                paramName: 'C_MONEY_FROM'
            },
            payment_date_to: {
                type: 'string',
                paramName: 'C_MONEY_TO'
            },
            received_date_from: {
                type: 'string',
                paramName: 'C_TRANSFER_FROM'
            },
            received_date_to: {
                type: 'string',
                paramName: 'C_TRANSFER_TO'
            },
            transfer_date_from: {
                type: 'string',
                paramName: 'C_DUE_FROM'
            },
            transfer_date_to: {
                type: 'string',
                paramName: 'C_DUE_TO'
            },
            from: {
                type: 'string',
                paramName: 'FROM',
                defaultsTo: '0'
            },
            to: {
                type: 'string',
                paramName: 'TO',
                defaultsTo: '10'
            },

        },
        list_outputs: {
            TOTALCOUNT: {
                show: true,
                outputName: 'TOTAL'
            },
            STT: {
                show: true,
                outputName: 'STT'
            },
            SOHD: {
                show: true,
                outputName: 'SOHD'
            },
            LOAIGD: {
                show: true,
                outputName: 'LOAIGD'
            },
            NGAYNT: {
                show: true,
                outputName: 'NGAYNT'
            },

            KYDAUTU: {
                show: true,
                outputName: 'KYDAUTU'
            },
            LOISUAT: {
                show: true,
                outputName: 'LOISUAT'
            },
            NGAYNHANCN: {
                show: true,
                outputName: 'NGAYNHANCN'
            },
            NGAYCN: {
                show: true,
                outputName: 'NGAYCN'
            },
            MATP: {
                show: true,
                outputName: 'MATP'
            },
            SOLUONG: {
                show: true,
                outputName: 'SOLUONG'
            },
            GIATRICN: {
                show: true,
                outputName: 'GIATRICN'
            },
            THUE: {
                show: true,
                outputName: 'TAX'
            },
        }
    },
    LIST_SALE_INFORMATION: {//4.4. Lấy thông tin sale
        cmd: "GET_WA_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            sale_id: {
                type: 'string',
                paramName: 'C_ID_CSKH'
            },
            department_id: {
                type: 'string',
                paramName: 'C_PHONGBAN'
            },
            unit_id: {
                type: 'string',
                paramName: 'C_DONVI'
            },
            from: {
                type: 'string',
                paramName: 'FROM',
                defaultsTo: '0'
            },
            to: {
                type: 'string',
                paramName: 'TO',
                defaultsTo: '10'
            },

        },
        list_outputs: {
            "TOTALCOUNT": {
                "show": true,
                "outputName": "TOTALCOUNT"
            },
            "STT": {
                "show": true,
                "outputName": "STT"
            },
            "IDCSKH": {
                "show": true,
                "outputName": "IDCSKH"
            },
            "HOTEN": {
                "show": true,
                "outputName": "HOTEN"
            },
            "CHUCVU": {
                "show": true,
                "outputName": "CHUCVU"
            },
            "PHONGBAN": {
                "show": true,
                "outputName": "PHONGBAN"
            },
            "DONVI": {
                "show": true,
                "outputName": "DONVI"
            },
            "VUNGMIEN": {
                "show": true,
                "outputName": "VUNGMIEN"
            },
            "SLNHANSUQL": {
                "show": true,
                "outputName": "SLNHANSUQL"
            },
            "AUMQL": {
                "show": true,
                "outputName": "AUMQL"
            },
            "SLKH": {
                "show": true,
                "outputName": "SLKH"
            },
            "CAP1": {
                "show": true,
                "outputName": "CAP1"
            },
            "CAP2": {
                "show": true,
                "outputName": "CAP2"
            },
            "CAP3": {
                "show": true,
                "outputName": "CAP3"
            },
            "CAP4": {
                "show": true,
                "outputName": "CAP4"
            },
            "CAP5": {
                "show": true,
                "outputName": "CAP5"
            },
            "CAP6": {
                "show": true,
                "outputName": "CAP6"
            },
            "CAP7": {
                "show": true,
                "outputName": "CAP7"
            }
        }
    },
    LIST_INFORMATION_BOND: {//4.5. Lấy thông tin trái phiếu
        cmd: "GET_BOND_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {

        },
        list_outputs: {
            TOTALCOUNT: {
                show: true,
                outputName: 'TOTAL'
            },
            STT: {
                show: true,
                outputName: 'STT'
            },
            PK_BOND_INFO: {
                show: true,
                outputName: 'BOND_ID'
            },
            C_CODE: {
                show: true,
                outputName: 'C_CODE'
            },
            C_NAME: {
                show: true,
                outputName: 'BOND_NAME'
            },
            C_ORGANIZATION_REISSUE: {
                show: true,
                outputName: 'BOND_ORGANIZATION_NAME'
            },
            VSD_CODE: {
                show: true,
                outputName: 'VSD_CODE'
            },
            FILENAME: {
                show: true,
                outputName: 'FILENAME'
            },
        }
    },
    LIST_BANK_ACCOUNT: {//4.6. Lấy tham số hệ thống - Danh sách tài khoản thanh toán
        cmd: "GET_SYS_PARAM_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            category: {
                type: 'string',
                paramName: 'C_CATEGORY',
                defaultsTo: 'LIST'
            },
            group: {
                type: 'string',
                paramName: 'C_GROUP',
                defaultsTo: 'BANK_ACCOUNT'
            },
        },
        list_outputs: {
            PK_SYS_PARAM_ID: {
                show: true,
                outputName: 'ID'
            },
            C_CATEGORY: {
                show: false,
                outputName: 'CATEGORY'
            },
            C_GROUP: {
                show: false,
                outputName: 'GROUP'
            },
            C_CODE: {
                show: true,
                outputName: 'CODE'
            },
            C_VALUE: {
                show: true,
                outputName: 'VALUE'
            },
            C_ORDER: {
                show: true,
                outputName: 'ORDER'
            },
        }
    },
    LIST_CONTRACT: {//4.7. Danh sách hợp đồng
        cmd: "GET_ORDER_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            account: {
                type: 'string',
                paramName: 'C_ACCOUNT'
            },
            cuscode: {
                type: 'string',
                paramName: 'C_CUS_CODE'
            },
            idcode: {
                type: 'string',
                paramName: 'C_ID_CSKH'

            },
            contract_id: {
                type: 'string',
                paramName: 'C_ORDER_NO'

            },
            bond_code: {
                type: 'string',
                paramName: 'C_BOND_CODE'

            },
            contract_type: {
                type: 'string',
                paramName: 'C_CONTRACT_TYPE'

            },
            term: {
                type: 'string',
                paramName: 'C_TERM'

            },
            cash_remain: {
                type: 'string',
                paramName: 'C_CASH_REMAIN'

            },
            cash_remain_from: {
                type: 'string',
                paramName: 'C_CASH_REMAIN_FROM'

            },
            cash_remain_to: {
                type: 'string',
                paramName: 'C_CASH_REMAIN_TO'

            },
            date_contract_from: {
                type: 'string',
                paramName: 'C_DATE_CONTRACT_FROM'

            },
            date_contract_to: {
                type: 'string',
                paramName: 'C_DATE_CONTRACT_TO'

            },
            due_date_from: {
                type: 'string',
                paramName: 'C_DUE_DATE_FROM'

            },
            due_date_to: {
                type: 'string',
                paramName: 'C_DUE_DATE_TO'

            },
            status: {
                type: 'string',
                paramName: 'C_STATUS'

            },
            econtract: {
                type: 'string',
                paramName: 'C_ECONTRACT'

            },
            from: {
                type: 'string',
                paramName: 'FROM',
                defaultsTo: '0'

            },
            to: {
                type: 'string',
                paramName: 'TO',
                defaultsTo: '10'

            },
        },
        list_outputs: {
            "TOTALCOUNT": {
                "show": true,
                "outputName": "TOTALCOUNT"
            },
            "STT": {
                "show": true,
                "outputName": "STT"
            },
            "ORDERID": {
                "show": true,
                "outputName": "ORDERID"
            },
            "APPID": {
                "show": true,
                "outputName": "APPID"
            },
            "MAKH": {
                "show": true,
                "outputName": "MAKH"
            },
            "SOHD": {
                "show": true,
                "outputName": "SOHD"
            },
            "HOTEN": {
                "show": true,
                "outputName": "HOTEN"
            },
            "MATP": {
                "show": true,
                "outputName": "MATP"
            },
            "HINHTHUC": {
                "show": true,
                "outputName": "HINHTHUC"
            },
            "KYHAN": {
                "show": true,
                "outputName": "KYHAN"
            },
            "SLTP": {
                "show": true,
                "outputName": "SLTP"
            },
            "GTDTCONLAI": {
                "show": true,
                "outputName": "GTDTCONLAI"
            },
            "NGAYHD": {
                "show": true,
                "outputName": "NGAYHD"
            },
            "NGAYCN": {
                "show": true,
                "outputName": "NGAYCN"
            },
            "LOISUAT": {
                "show": true,
                "outputName": "LOISUAT"
            },
            "IDSALEHD": {
                "show": true,
                "outputName": "IDSALEHD"
            },
            "TENSALEHD": {
                "show": true,
                "outputName": "TENSALEHD"
            },
            "TRANGTHAIGD": {
                "show": true,
                "outputName": "TRANGTHAIGD"
            },
            "ECONTRACT": {
                "show": true,
                "outputName": "ECONTRACT"
            }
        }
    },
    LIST_CONTRACT_DETAIL: {//4.8. Chi tiết hợp đồng
        cmd: "GET_ORDER_DETAIL_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            order_id: {
                type: 'string',
                paramName: 'C_ORDER_ID',
                required: true
            },
            appenix_id: {
                type: 'string',
                paramName: 'C_APPENIX_ID',
            },
        },
        list_outputs: {
            "SOHD": {
                "show": true,
                "outputName": "SOHD"
            },
            "MAKH": {
                "show": true,
                "outputName": "MAKH"
            },
            "HOTEN": {
                "show": true,
                "outputName": "HOTEN"
            },
            "SOGIAYTO": {
                "show": true,
                "outputName": "SOGIAYTO"
            },
            "IDSALE": {
                "show": true,
                "outputName": "IDSALE"
            },
            "TENSALE": {
                "show": true,
                "outputName": "TENSALE"
            },
            "IDCSKH": {
                "show": true,
                "outputName": "IDCSKH"
            },
            "TENCSKH": {
                "show": true,
                "outputName": "TENCSKH"
            },
            "HINHTHUC": {
                "show": true,
                "outputName": "HINHTHUC"
            },
            "NGAYNT": {
                "show": true,
                "outputName": "NGAYNT"
            },
            "NGAYHD": {
                "show": true,
                "outputName": "NGAYHD"
            },
            "NGAYCN": {
                "show": true,
                "outputName": "NGAYCN"
            },
            "NGAYNHANCN": {
                "show": true,
                "outputName": "NGAYNHANCN"
            },
            "GIATRIDAUTU": {
                "show": true,
                "outputName": "GIATRIDAUTU"
            },
            "GIATRIDAUTUCONLAI": {
                "show": true,
                "outputName": "GIATRIDAUTUCONLAI"
            },
            "ID_BOND_PACK": {
                "show": true,
                "outputName": "ID_BOND_PACK"
            },
            "MATP": {
                "show": true,
                "outputName": "MATP"
            },
            "SLTP": {
                "show": true,
                "outputName": "SLTP"
            },
            "KYHAN": {
                "show": true,
                "outputName": "KYHAN"
            },
            "LOISUAT": {
                "show": true,
                "outputName": "LOISUAT"
            },
            "GIATRICN": {
                "show": true,
                "outputName": "GIATRICN"
            },
            "THUE": {
                "show": true,
                "outputName": "THUE"
            },
            "GIATRISAUTHUE": {
                "show": true,
                "outputName": "GIATRISAUTHUE"
            },
            "DONGTIEN": {
                "show": true,
                "outputName": "DONGTIEN"
            },
            "THAOTACHIENTAI": {
                "show": true,
                "outputName": "THAOTACHIENTAI"
            },
            "TK_THANHTOAN": {
                "show": true,
                "outputName": "TK_THANHTOAN"
            },
            "TK_NHAN_THANHTOAN": {
                "show": true,
                "outputName": "TK_NHAN_THANHTOAN"
            },
            "GIA_HAN": {
                "show": true,
                "outputName": "GIA_HAN"
            },
            "BAN": {
                "show": true,
                "outputName": "BAN"
            },
            "ECONTRACT": {
                "show": true,
                "outputName": "ECONTRACT"
            },
        }
    },
    LIST_BOND_FOR_ORDER: {//4.10. Lấy thông tin trái phiếu phù hợp theo khách hàng
        cmd: "GET_BOND_FOR_ORDER_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            customer_id: {
                type: 'string',
                required: true,
                paramName: 'C_CUS_CODE',
            },
            date: {
                type: 'string',
                required: true,
                paramName: 'C_DATE',
            },
            transfer_date: {
                type: 'string',
                paramName: 'C_TRANSFER_DATE',
            },
            id_sale: {
                type: 'string',
                required: true,
                paramName: 'C_ID_SALE',
            },
            type: {
                type: 'string',
                required: true,
                paramName: 'C_TYPE',
            },
            term_type: {
                type: 'string',
                paramName: 'C_TERM_TYPE',
            },
            bussiness_type: {
                type: 'string',
                paramName: 'C_BUSSINESS_TYPE',
            },
            term: {
                type: 'string',
                paramName: 'C_TERM',
            },
        },
        list_outputs: {
            "C_CODE": {
                "show": true,
                "outputName": "C_CODE"
            },
            "PK_BOND_PACK": {
                "show": true,
                "outputName": "PK_BOND_PACK"
            },
            "LAICOUPON": {
                "show": true,
                "outputName": "LAICOUPON"
            },
            "NGAYBATDAU": {
                "show": true,
                "outputName": "NGAYBATDAU"
            },
            "NGAYKETTHUC": {
                "show": true,
                "outputName": "NGAYKETTHUC"
            },
            "TENNGUOISOHUU": {
                "show": true,
                "outputName": "TENNGUOISOHUU"
            },
            "NGAYKYDAU": {
                "show": true,
                "outputName": "NGAYKYDAU"
            },
            "SOLUONG": {
                "show": true,
                "outputName": "SOLUONG"
            },
            "HIENTHINHADAUTUCHIENLUOC": {
                "show": true,
                "outputName": "HIENTHINHADAUTUCHIENLUOC"
            },
            "THUCAP": {
                "show": true,
                "outputName": "THUCAP"
            },
            "LOAINGANHNGHE": {
                "show": true,
                "outputName": "LOAINGANHNGHE"
            },
            "C_PURPOSE": {
                "show": true,
                "outputName": "PURPOSE"
            }
        }
    },
    LIST_TERM_BY_BOND: {//4.11. Lấy kỳ hạn theo chính sách
        cmd: "GET_TERM_BY_BOND_PACK_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            bond_code: {
                type: 'string',
                required: true,
                paramName: 'C_BOND_PACK'
            },
            customer_id: {
                type: 'string',
                required: true,
                paramName: 'C_CUS_CODE'
            },
            date: {
                type: 'string',
                required: true,
                paramName: 'C_DATE'
            },
            id_sale: {
                type: 'string',
                required: true,
                paramName: 'C_ID_SALE'
            },
            type: {
                type: 'string',
                required: true,
                paramName: 'C_TYPE'
            },
            term_type: {
                type: 'string',
                required: true,
                paramName: 'C_TERM_TYPE'
            },
            term_id: {
                type: 'string',
                paramName: 'C_TERM'
            },
        },
        list_outputs: {
            IDBANGHI: {
                show: true,
                outputName: 'IDBANGHI'
            },
            KYHAN: {
                show: true,
                outputName: 'KYHAN'
            },
            LAISUAT: {
                show: true,
                outputName: 'LAISUAT'
            },
            C_CAL_PRICE: {
                show: true,
                outputName: 'C_CAL_PRICE'
            },
            C_CHANGE_OWNER: {
                show: true,
                outputName: 'C_CHANGE_OWNER'
            },
            C_CAL_FROM_MONEY_DATE: {
                show: true,
                outputName: 'C_CAL_FROM_MONEY_DATE'
            },
            C_TERM_NAME: {
                show: true,
                outputName: 'C_TERM_NAME'
            },
            C_ORDER: {
                show: true,
                outputName: 'C_ORDER'
            },
        }
    },
    LIST_CONTRACT_BOND_LIQUID_EXTEND: {//4.12. Danh sách tài sản (hợp đồng) dùng cho thanh lý và gia hạn
        cmd: "GET_CONTRACT_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            account: {
                type: 'string',
                paramName: 'C_ACCOUNT'
            },
            fullname: {
                type: 'string',
                paramName: 'C_FULL_NAME'

            },
            bond_code: {
                type: 'string',
                paramName: 'C_BONDPACK'

            },
            contract_id: {
                type: 'string',
                paramName: 'C_APPENDIX_NO'

            },
            status: {
                type: 'string',
                paramName: 'C_STATUS'

            },
            status_hl: {
                type: 'string',
                paramName: 'C_STATUSHL'

            },
            sign_date_from: {
                type: 'string',
                paramName: 'C_SIGN_DATE_FROM'

            },
            sign_date_to: {
                type: 'string',
                paramName: 'C_SIGN_DATE_TO'

            },
            mature_date_from: {
                type: 'string',
                paramName: 'C_MATURE_DATE_FROM'

            },
            mature_date_to: {
                type: 'string',
                paramName: 'C_MATURE_DATE_TO'

            },
        },
        list_outputs: {
            "PK_BOND_APPENIX": {
                "show": true,
                "outputName": "PK_BOND_APPENIX"
            },
            "C_APP_NO": {
                "show": true,
                "outputName": "C_APP_NO"
            },
            "C_ACCOUNT": {
                "show": true,
                "outputName": "C_ACCOUNT"
            },
            "C_RATE_ADD": {
                "show": true,
                "outputName": "C_RATE_ADD"
            },
            "C_VOLUME": {
                "show": true,
                "outputName": "C_VOLUME"
            },
            "C_TOTAL": {
                "show": true,
                "outputName": "C_TOTAL"
            },
            "C_APPROVED_STATUS": {
                "show": true,
                "outputName": "C_APPROVED_STATUS"
            },
            "C_CREATED_DATE": {
                "show": true,
                "outputName": "C_CREATED_DATE"
            },
            "C_UPDATED_DATE": {
                "show": true,
                "outputName": "C_UPDATED_DATE"
            },
            "FK_BOND_PACK_ID": {
                "show": true,
                "outputName": "FK_BOND_PACK_ID"
            },
            "C_ROLL_TYPE": {
                "show": true,
                "outputName": "C_ROLL_TYPE"
            },
            "C_ROLL_NO": {
                "show": true,
                "outputName": "C_ROLL_NO"
            },
            "C_STATUS": {
                "show": true,
                "outputName": "C_STATUS"
            },
            "C_POST_DATE": {
                "show": true,
                "outputName": "C_POST_DATE"
            },
            "C_MATURE_DATE": {
                "show": true,
                "outputName": "C_MATURE_DATE"
            },
            "C_DUE_DATE": {
                "show": true,
                "outputName": "C_DUE_DATE"
            },
            "CUSTOMER_NAME": {
                "show": true,
                "outputName": "CUSTOMER_NAME"
            },
            "BOND_PACK_NAME": {
                "show": true,
                "outputName": "BOND_PACK_NAME"
            },
            "C_RELEASED": {
                "show": true,
                "outputName": "C_RELEASED"
            },
            "C_TERM_TYPE": {
                "show": true,
                "outputName": "C_TERM_TYPE"
            },
            "C_PAYMENT_TYPE": {
                "show": true,
                "outputName": "C_PAYMENT_TYPE"
            },
            "C_CHANEL": {
                "show": true,
                "outputName": "C_CHANEL"
            },
            "THAOTACHIENTAI": {
                "show": true,
                "outputName": "THAOTACHIENTAI"
            }
        }
    },
    LIST_CAL_INTEREST: {//4.13. Lấy lãi suất theo trái phiếu tương ứng
        cmd: "GET_CAL_INTEREST_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            date: {
                type: 'string',
                required: true,
                paramName: 'C_DATE'

            },
            bond_code: {
                type: 'string',
                required: true,
                paramName: 'C_BOND_PACK'
            },
            date_money: {
                type: 'string',
                required: true,
                paramName: 'C_DATE_MONEY'

            },
            first_coupon_date: {
                type: 'string',
                required: true,
                paramName: 'C_FIRST_COUPON_DATE'

            },
            customer_id: {
                type: 'string',
                required: true,
                paramName: 'C_CUS_CODE'

            },
            total: {
                type: 'string',
                required: true,
                paramName: 'C_TOTAL'

            },
            due_date: {
                type: 'string',
                //  required: true,
                paramName: 'C_DUE_DATE'

            },
            type_cal: {
                type: 'string',
                required: true,
                paramName: 'C_TYPE_CAL'

            },
            keep_all: {
                type: 'string',
                required: true,
                paramName: 'C_KEEP_ALL'

            },
            trans_type: {
                type: 'string',
                required: true,
                paramName: 'C_SECONDARY'

            },
            cal_from_date_money: {
                type: 'string',
                required: true,
                paramName: 'C_CAL_FROM_DATE_MONEY'

            },
            term_type: {
                type: 'string',
                required: true,
                paramName: 'C_TERM_TYPE'

            },
            policy_id: {
                type: 'string',
                required: true,
                paramName: 'C_POLICY_ID'

            },
            sale_id: {
                type: 'string',
                //required: true,
                paramName: 'C_ID_SALE'

            },
        },
        list_outputs: {
            "GIABAN1TP": {
                "show": true,
                "outputName": "GIABAN1TP"
            },
            "SOLUONGTPDATMUA": {
                "show": true,
                "outputName": "SOLUONGTPDATMUA"
            },
            "TONGMENHGIATPDATMUA": {
                "show": true,
                "outputName": "TONGMENHGIATPDATMUA"
            },
            "TONGGIATRIGIAODICH": {
                "show": true,
                "outputName": "TONGGIATRIGIAODICH"
            },
            "TYLEPHUTROI": {
                "show": true,
                "outputName": "TYLEPHUTROI"
            },
            "TONGGIAQUYDOI": {
                "show": true,
                "outputName": "TONGGIAQUYDOI"
            },
            "GIAMUABANTPCOSO": {
                "show": true,
                "outputName": "GIAMUABANTPCOSO"
            },
            "LOISUATDAUTU": {
                "show": true,
                "outputName": "LOISUATDAUTU"
            },
            "NGAYBATDAUKYDAUTU": {
                "show": true,
                "outputName": "NGAYBATDAUKYDAUTU"
            },
            "NGAYKETTHUCKYDAUTU": {
                "show": true,
                "outputName": "NGAYKETTHUCKYDAUTU"
            },
            "SONGAYDAUTU": {
                "show": true,
                "outputName": "SONGAYDAUTU"
            },
            "LOITUCDAUTU": {
                "show": true,
                "outputName": "LOITUCDAUTU"
            },
            "TONGGIATRIDAUTU": {
                "show": true,
                "outputName": "TONGGIATRIDAUTU"
            },
            "SONGAYHOTRO": {
                "show": true,
                "outputName": "SONGAYHOTRO"
            },
            "SOTIENHOTRO": {
                "show": true,
                "outputName": "SOTIENHOTRO"
            },
            "GIATRIMUABANCUOIKY": {
                "show": true,
                "outputName": "GIATRIMUABANCUOIKY"
            },
            "THUE": {
                "show": true,
                "outputName": "THUE"
            },
            "TONGGIATRIMUABANGOMTHUE": {
                "show": true,
                "outputName": "TONGGIATRIMUABANGOMTHUE"
            },
            "PHANTRAMTHUECHUYENNHUONG": {
                "show": true,
                "outputName": "PHANTRAMTHUECHUYENNHUONG"
            },
            "PHANTRAMTHUETNCN": {
                "show": true,
                "outputName": "PHANTRAMTHUETNCN"
            },
            "CHITIETDONGTIEN": {
                "show": true,
                "outputName": "CHITIETDONGTIEN"
            },
            "IDUUDAILAISUAT": {
                "show": true,
                "outputName": "IDUUDAILAISUAT"
            },
            "LAISUATUUDAI": {
                "show": true,
                "outputName": "LAISUATUUDAI"
            },
            "DONGTIEN1TRAI": {
                "show": true,
                "outputName": "DONGTIEN1TRAI"
            }
        }
    },
    EXEC_ADD_ORDER: {//4.14. Lập mới hợp đồng
        cmd: "ADD_ORDER_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            date: {
                type: 'string',
                required: true,
                paramName: 'C_DATE'

            },
            bond_code: {
                type: 'string',
                required: true,
                paramName: 'C_BOND_PACK'
            },
            date_money: {
                type: 'string',
                required: true,
                paramName: 'C_DATE_MONEY'

            },
            first_coupon_date: {
                type: 'string',
                required: true,
                paramName: 'C_FIRST_COUPON_DATE'

            },
            customer_id: {
                type: 'string',
                required: true,
                paramName: 'C_CUS_CODE'

            },
            total: {
                type: 'string',
                required: true,
                paramName: 'C_TOTAL'

            },
            due_date: {
                type: 'string',
                //  required: true,
                paramName: 'C_DUE_DATE'

            },
            type_cal: {
                type: 'string',
                required: true,
                paramName: 'C_TYPE_CAL'

            },
            keep_all: {
                type: 'string',
                required: true,
                paramName: 'C_KEEP_ALL'

            },
            trans_type: {
                type: 'string',
                required: true,
                paramName: 'C_SECONDARY'

            },
            cal_from_date_money: {
                type: 'string',
                required: true,
                paramName: 'C_CAL_FROM_DATE_MONEY'

            },
            sale_id: {
                type: 'string',
                //required: true,
                paramName: 'C_ID_SALE'

            },
            term_type: {
                type: 'string',
                required: true,
                paramName: 'C_TERM_TYPE'

            },
            policy_id: {
                type: 'string',
                required: true,
                paramName: 'C_POLICY_ID'

            },
            source_money_id: {
                type: 'string',
                required: true,
                paramName: 'C_SOURCE_MONEY'

            },
            receive_bank_id: {
                type: 'string',
                required: true,
                paramName: 'C_RECEIVE_BANK'

            },
            econtract: {
                type: 'string',
                //required: true,
                required: true,
                paramName: 'C_ECONTRACT'

            },

        },
        list_outputs: {
            "ID_HOPDONG": {
                "show": true,
                "outputName": "ID_HOPDONG"
            }
        }
    },
    LIST_CAL_INTEREST_EXTEND: {//4.15. Lấy chính sách gia hạn
        cmd: "GET_CAL_INTEREST_EXTEND_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            contract_id: {
                type: 'string',
                paramName: 'C_ID',
                //   required: true
            },
            sale_id: {
                type: 'string',
                paramName: 'C_ID_SALE',
            },
            policy_id: {
                type: 'string',
                paramName: 'PK_POLICY_RATE',
            },
        },
        list_outputs: {
            "GIABAN1TP": {
                "show": true,
                "outputName": "GIABAN1TP"
            },
            "SOLUONGTPDATMUA": {
                "show": true,
                "outputName": "SOLUONGTPDATMUA"
            },
            "TONGMENHGIATPDATMUA": {
                "show": true,
                "outputName": "TONGMENHGIATPDATMUA"
            },
            "TONGGIATRIGIAODICH": {
                "show": true,
                "outputName": "TONGGIATRIGIAODICH"
            },
            "TYLEPHUTROI": {
                "show": true,
                "outputName": "TYLEPHUTROI"
            },
            "TONGGIAQUYDOI": {
                "show": true,
                "outputName": "TONGGIAQUYDOI"
            },
            "GIAMUABANTPCOSO": {
                "show": true,
                "outputName": "GIAMUABANTPCOSO"
            },
            "LOISUATDAUTU": {
                "show": true,
                "outputName": "LOISUATDAUTU"
            },
            "NGAYBATDAUKYDAUTU": {
                "show": true,
                "outputName": "NGAYBATDAUKYDAUTU"
            },
            "NGAYKETTHUCKYDAUTU": {
                "show": true,
                "outputName": "NGAYKETTHUCKYDAUTU"
            },
            "SONGAYDAUTU": {
                "show": true,
                "outputName": "SONGAYDAUTU"
            },
            "LOITUCDAUTU": {
                "show": true,
                "outputName": "LOITUCDAUTU"
            },
            "TONGGIATRIDAUTU": {
                "show": true,
                "outputName": "TONGGIATRIDAUTU"
            },
            "SONGAYHOTRO": {
                "show": true,
                "outputName": "SONGAYHOTRO"
            },
            "SOTIENHOTRO": {
                "show": true,
                "outputName": "SOTIENHOTRO"
            },
            "GIATRIMUABANCUOIKY": {
                "show": true,
                "outputName": "GIATRIMUABANCUOIKY"
            },
            "THUE": {
                "show": true,
                "outputName": "THUE"
            },
            "TONGGIATRIMUABANGOMTHUE": {
                "show": true,
                "outputName": "TONGGIATRIMUABANGOMTHUE"
            },
            "PHANTRAMTHUECHUYENNHUONG": {
                "show": true,
                "outputName": "PHANTRAMTHUECHUYENNHUONG"
            },
            "PHANTRAMTHUETNCN": {
                "show": true,
                "outputName": "PHANTRAMTHUETNCN"
            },
            "CHITIETDONGTIEN": {
                "show": true,
                "outputName": "CHITIETDONGTIEN"
            },
            "IDUUDAILAISUAT": {
                "show": true,
                "outputName": "IDUUDAILAISUAT"
            },
            "LAISUATUUDAI": {
                "show": true,
                "outputName": "LAISUATUUDAI"
            },
            "DONGTIEN1TRAI": {
                "show": true,
                "outputName": "DONGTIEN1TRAI"
            },
            "CHITIETLOITUCGIAHAN": {
                "show": true,
                "outputName": "CHITIETLOITUCGIAHAN"
            },
            "TONGSONGAYKYDAUTU": {
                "show": true,
                "outputName": "TONGSONGAYKYDAUTU"
            },
            "TONGLOITUCGIAHAN": {
                "show": true,
                "outputName": "TONGLOITUCGIAHAN"
            },
            "LOISUATPHANGKYGIAHAN": {
                "show": true,
                "outputName": "LOISUATPHANGKYGIAHAN"
            },
            "CHITIETDONGTIENKYTRUOC": {
                "show": true,
                "outputName": "CHITIETDONGTIENKYTRUOC"
            },
            "LAICACKYTRUOC": {
                "show": true,
                "outputName": "LAICACKYTRUOC"
            },
            "SOTIENCHUYENQUYEN": {
                "show": true,
                "outputName": "SOTIENCHUYENQUYEN"
            }
        }
    },
    EXEC_ADD_BOND_EXTEND: {//4.16. Thực hiện gia hạn
        cmd: "ADD_BOND_EXTEND_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            contract_id: {
                type: 'string',
                required: true,
                paramName: 'C_ID'
            },
            policy_rate_id: {
                type: 'string',
                required: true,
                paramName: 'PK_POLICY_RATE'

            },
            sale_id: {
                type: 'string',
                //required: true,
                paramName: 'C_ID_SALE'

            },
            econtract: {
                type: 'string',
                //required: true,
                required: true,
                paramName: 'C_ECONTRACT'

            },

        },
        list_outputs: {
            "ID_HOPDONG": {
                "show": true,
                "outputName": "ID_HOPDONG"
            }
        }
    },
    LIST_INTEREST_FOR_LIQUID: {//4.17. Tính toán thanh lý
        cmd: "GET_INTEREST_FOR_LIQUID_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            app_id: {
                type: 'string',
                paramName: 'C_APP_ID',
                required: true
            },
            due_date: {
                type: 'string',
                paramName: 'C_DUE_DATE',
            },
        },
        list_outputs: {
            "SONGAY": {
                "show": true,
                "outputName": "SONGAY"
            },
            "SOLUONGTP": {
                "show": true,
                "outputName": "SOLUONGTP"
            },
            "LAIDAUTU": {
                "show": true,
                "outputName": "LAIDAUTU"
            },
            "TIENGOC": {
                "show": true,
                "outputName": "TIENGOC"
            },
            "KHOANHOTRO": {
                "show": true,
                "outputName": "KHOANHOTRO"
            },
            "TONGGIATRIDAUTU": {
                "show": true,
                "outputName": "TONGGIATRIDAUTU"
            },
            "LAISUAT": {
                "show": true,
                "outputName": "LAISUAT"
            },
            "NGAYBATDAUKYDAUTU": {
                "show": true,
                "outputName": "NGAYBATDAUKYDAUTU"
            },
            "NGAYKETTHUCKYDAUTU": {
                "show": true,
                "outputName": "NGAYKETTHUCKYDAUTU"
            },
            "COUPONDANHAN": {
                "show": true,
                "outputName": "COUPONDANHAN"
            },
            "GIATRIMUABANCUOIKY": {
                "show": true,
                "outputName": "GIATRIMUABANCUOIKY"
            },
            "THUE": {
                "show": true,
                "outputName": "THUE"
            },
            "TONGGIATRIMUABAN": {
                "show": true,
                "outputName": "TONGGIATRIMUABAN"
            },
            "BENTRATHUE": {
                "show": true,
                "outputName": "BENTRATHUE"
            },
            "THUECHUYENNHUONG": {
                "show": true,
                "outputName": "THUECHUYENNHUONG"
            },
            "CHITIETDONGTIEN": {
                "show": true,
                "outputName": "CHITIETDONGTIEN"
            }
        }
    },
    EXEC_ADD_BOND_LIQUID: {//4.18. Thực hiện thanh lý
        cmd: "ADD_BOND_LIQUID_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            app_id: {
                type: 'string',
                required: true,
                paramName: 'C_APP_ID'
            },
            cusben_receive: {
                type: 'string',
                required: true,
                paramName: 'C_CUSBEN_RECEIVE'

            },
            econtract: {
                type: 'string',
                //required: true,
                required: true,
                paramName: 'C_ECONTRACT'

            },

        },
        list_outputs: {
            "ID_HOPDONG": {
                "show": true,
                "outputName": "ID_HOPDONG"
            }
        }
    },
    LIST_REPORT_TOTAL_CUSTOMER: {//4.19. Tổng số lượng khách hàng
        cmd: "GET_REPORT_TOTAL_CUSTOMER_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            sale_id: {
                type: 'string',
                paramName: 'C_SALE_ID',
            },
            from: {
                type: 'string',
                paramName: 'FROM',
                defaultsTo: '0'
            },
            to: {
                type: 'string',
                paramName: 'TO',
                defaultsTo: '10'
            },
        },
        list_outputs: {
            "TOTALCOUNT": {
                "show": true,
                "outputName": "TOTALCOUNT"
            },
            "STT": {
                "show": true,
                "outputName": "STT"
            },
            "SALECODE": {
                "show": true,
                "outputName": "SALECODE"
            },
            "SALENAME": {
                "show": true,
                "outputName": "SALENAME"
            },
            "SLKH": {
                "show": true,
                "outputName": "SLKH"
            },
            "TONGSLKH": {
                "show": true,
                "outputName": "TONGSLKH"
            }
        }
    },
    LIST_REPORT_GROWTH_CUSTOMER: {//4.20. Tăng trưởng khách hàng
        cmd: "GET_REPORT_GROWTH_CUSTOMER_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            sale_id: {
                type: 'string',
                paramName: 'C_SALE_ID',
            }
        },
        list_outputs: {
            "SO_KHACH_HANG": {
                "show": true,
                "outputName": "SO_KHACH_HANG"
            },
            "QUY": {
                "show": true,
                "outputName": "QUY"
            }
        }
    },
    LIST_REPORT_TOTAL_NAV_BY_BOND: {//4.21. Tăng NAV
        cmd: "GET_REPORT_TOTAL_NAV_BY_BOND_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            sale_id: {
                type: 'string',
                paramName: 'C_SALE_ID',
            },
            from: {
                type: 'string',
                paramName: 'FROM',
                defaultsTo: '0'
            },
            to: {
                type: 'string',
                paramName: 'TO',
                defaultsTo: '10'
            },
        },
        list_outputs: {
            "TOTALCOUNT": {
                "show": true,
                "outputName": "TOTALCOUNT"
            },
            "STT": {
                "show": true,
                "outputName": "STT"
            },
            "TRAIPHIEU": {
                "show": true,
                "outputName": "TRAIPHIEU"
            },
            "NAV": {
                "show": true,
                "outputName": "NAV"
            },
            "NAVHIENHUU": {
                "show": true,
                "outputName": "NAVHIENHUU"
            }
        }
    },
    LIST_REPORT_TOTAL_NAV_BY_TERM: {//4.22. Tổng hợp NAV theo kỳ hạn
        cmd: "GET_REPORT_TOTAL_NAV_BY_TERM_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            sale_id: {
                type: 'string',
                paramName: 'C_SALE_ID'
            },
            from: {
                type: 'string',
                paramName: 'FROM'
            },
            to: {
                type: 'string',
                paramName: 'TO'
            }

        },
        list_outputs: {
            TOTALCOUNT: {
                show: true,
                outputName: 'TOTALCOUNT'
            },
            STT: {
                show: true,
                outputName: 'STT'
            },
            KYHAN: {
                show: true,
                outputName: 'KYHAN'
            },
            NAV: {
                show: true,
                outputName: 'NAV'
            },
            NAVHIENHUU: {
                show: true,
                outputName: 'NAVHIENHUU'
            },
        }
    },
    LIST_REPORT_GROWTH_NAV: {//4.23. Tăng trưởng NAV
        cmd: "GET_REPORT_GROWTH_NAV_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            sale_id: {
                type: 'string',
                paramName: 'C_SALE_ID',
            },
            from: {
                type: 'string',
                paramName: 'FROM',
                defaultsTo: '0'
            },
            to: {
                type: 'string',
                paramName: 'TO',
                defaultsTo: '10'
            },
        },
        list_outputs: {
            "STT": {
                "show": true,
                "outputName": "STT"
            },
            "TOTALCOUNT": {
                "show": true,
                "outputName": "TOTALCOUNT"
            },
            "THANG": {
                "show": true,
                "outputName": "THANG"
            },
            "NAV": {
                "show": true,
                "outputName": "NAV"
            },
            "+/-NAV": {
                "show": true,
                "outputName": "NAV_CHANGE"
            }
        }
    },
    LIST_REPORT_EXPECT_INCOME: {//4.24. Thu nhập dự kiến
        cmd: "GET_REPORT_EXPECT_INCOME_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            sale_id: {
                type: 'string',
                paramName: 'C_SALE_ID',
            },
            from: {
                type: 'string',
                paramName: 'FROM',
                defaultsTo: '0'
            },
            to: {
                type: 'string',
                paramName: 'TO',
                defaultsTo: '10'
            },
        },
        list_outputs: {
            "TOTALCOUNT": {
                "show": true,
                "outputName": "TOTALCOUNT"
            },
            "STT": {
                "show": true,
                "outputName": "STT"
            },
            "KYHAN": {
                "show": true,
                "outputName": "KYHAN"
            },
            "TNDUKIEN": {
                "show": true,
                "outputName": "TNDUKIEN"
            },
            "TAMUNG": {
                "show": true,
                "outputName": "TAMUNG"
            },
            "CONDUOCTHANHTOAN": {
                "show": true,
                "outputName": "CONDUOCTHANHTOAN"
            }
        }
    },
    LIST_GROUP_SALE: {//4.25. Danh sách nhóm của ĐVKD - phong ban
        cmd: "GET_GROUP_SALE_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {

        },
        list_outputs: {
            MAGROUP: {
                show: true,
                outputName: 'VALUE'
            },
            TENGROUP: {
                show: true,
                outputName: 'LABEL'
            },
        }
    },
    LIST_UNIT_SALE: {//4.26. Danh sách đơn vị của ĐVKD
        cmd: "GET_UNIT_SALE_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {

        },
        list_outputs: {
            MADONVI: {
                show: true,
                outputName: 'VALUE'
            },
            TENDONVI: {
                show: true,
                outputName: 'LABEL'
            },
        }
    },
    LIST_BANK_ACCOUNT_RECEIVE: {//4.27. Danh sách tài khoản nhận thanh toán của KH
        cmd: "GET_CUS_BEN_BY_CUS_CODE_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            customer_id: {
                type: 'string',
                paramName: 'C_CUS_CODE',
            },

        },
        list_outputs: {
            "MA_NGAN_HANG": {
                "show": true,
                "outputName": "MA_NGAN_HANG"
            },
            "MA_TK": {
                "show": true,
                "outputName": "MA_TK"
            },
            "TEN_TK": {
                "show": true,
                "outputName": "TEN_TK"
            },
            "TEN_NGAN_HANG": {
                "show": true,
                "outputName": "TEN_NGAN_HANG"
            },
            "CHI_NHANH": {
                "show": true,
                "outputName": "CHI_NHANH"
            }
        }
    },
    LIST_CUS_DETAIL_HOME: {//4.28. Lấy thông tin khách hàng
        cmd: "GET_CUS_DETAIL_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            customer_id: {
                type: 'string',
                paramName: 'C_CUS_CODE',
            },

        },
        list_outputs: {
            "PK_BOND_CUSTOMER": {
                "show": true,
                "outputName": "PK_BOND_CUSTOMER"
            },
            "C_CUST_FULL_NAME": {
                "show": true,
                "outputName": "C_CUST_FULL_NAME"
            },
            "C_CARD_ID": {
                "show": true,
                "outputName": "C_CARD_ID"
            },
            "C_CARD_ID_TYPE": {
                "show": true,
                "outputName": "C_CARD_ID_TYPE"
            },
            "C_MARKETING_ID": {
                "show": true,
                "outputName": "C_MARKETING_ID"
            }
        }
    },
    LIST_GET_SYS_PARAM_HOME: {//4.29. Lấy tham số hệ thống của DTND
        cmd: "GET_SYS_PARAM_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: true,
        list_inputs: {
            category_id: {
                type: 'string',
                paramName: 'C_CATEGORY',
            },
            group_id: {
                type: 'string',
                paramName: 'C_GROUP',
            },
        },
        list_outputs: {
            "PK_SYS_PARAM_ID": {
                "show": true,
                "outputName": "PK_SYS_PARAM_ID"
            },
            "C_CATEGORY": {
                "show": true,
                "outputName": "C_CATEGORY"
            },
            "C_GROUP": {
                "show": true,
                "outputName": "C_GROUP"
            },
            "C_CODE": {
                "show": true,
                "outputName": "C_CODE"
            },
            "C_VALUE": {
                "show": true,
                "outputName": "C_VALUE"
            },
            "C_ORDER": {
                "show": true,
                "outputName": "C_ORDER"
            }
        }
    },
    LIST_BCC_HOME: {//4.28. Danh sách hợp đồng BCC
        cmd: "GET_BCC_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            C_CONTRACT_CODE: {
                type: 'string',
                paramName: 'C_CONTRACT_CODE',
            },
            C_CUS_CODE: {
                type: 'string',
                paramName: 'C_CUS_CODE',
            },
            C_ODYCD: {
                type: 'string',
                paramName: 'C_ODYCD',
            },
            C_CUS_NAME: {
                type: 'string',
                paramName: 'C_CUS_NAME',
            },
            C_PARTNER_CODE: {
                type: 'string',
                paramName: 'C_PARTNER_CODE',
            },
            C_PARTNER_NAME: {
                type: 'string',
                paramName: 'C_PARTNER_NAME',
            },
            C_ID_SALE: {
                type: 'string',
                paramName: 'C_ID_SALE',
            },
            C_NUM_DAY_FROM: {
                type: 'string',
                paramName: 'C_NUM_DAY_FROM',
            },
            C_NUM_DAY_TO: {
                type: 'string',
                paramName: 'C_NUM_DAY_TO',
            },
            C_NUM_EXTEND_FROM: {
                type: 'string',
                paramName: 'C_NUM_EXTEND_FROM',
            },
            C_NUM_EXTEND_TO: {
                type: 'string',
                paramName: 'C_NUM_EXTEND_TO',
            },
            C_VALUE_FROM: {
                type: 'string',
                paramName: 'C_VALUE_FROM',
            },
            C_VALUE_TO: {
                type: 'string',
                paramName: 'C_VALUE_TO',
            },
            C_DATE_MONEY_FROM: {
                type: 'string',
                paramName: 'C_DATE_MONEY_FROM',
            },
            C_DATE_MONEY_TO: {
                type: 'string',
                paramName: 'C_DATE_MONEY_TO',
            },
            C_DATE_EXP_FROM: {
                type: 'string',
                paramName: 'C_DATE_EXP_FROM',
            },
            C_DATE_EXP_TO: {
                type: 'string',
                paramName: 'C_DATE_EXP_TO',
            },
            FROM: {
                type: 'string',
                paramName: 'FROM',
            },
            TO: {
                type: 'string',
                paramName: 'TO',
            },


        },
        list_outputs: {}
    },
    LIST_BCC_DETAIL_HOME: {//4.29. Chi tiết hợp đồng BCC
        cmd: "GET_BCC_DETAIL_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            C_ID: {
                type: 'string',
                paramName: 'C_ID',
                required: true
            },
        },
        list_outputs: {}
    },
    LIST_LOAN_HOME: {//4.30. Danh sách hợp đồng vay cầm cố
        cmd: "GET_LOAN_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            C_CONTRACT_CODE: {
                type: 'string',
                paramName: 'C_CONTRACT_CODE',
            },
            C_CUS_CODE: {
                type: 'string',
                paramName: 'C_CUS_CODE',
            },
            C_ODYCD: {
                type: 'string',
                paramName: 'C_ODYCD',
            },
            C_CUS_NAME: {
                type: 'string',
                paramName: 'C_CUS_NAME',
            },
            C_PARTNER_CODE: {
                type: 'string',
                paramName: 'C_PARTNER_CODE',
            },
            C_PARTNER_NAME: {
                type: 'string',
                paramName: 'C_PARTNER_NAME',
            },
            C_ID_SALE: {
                type: 'string',
                paramName: 'C_ID_SALE',
            },
            C_APPENIX_CODE: {
                type: 'string',
                paramName: 'C_APPENIX_CODE',
            },
            C_NUM_DAY_OVER_FROM: {
                type: 'string',
                paramName: 'C_NUM_DAY_OVER_FROM',
            },
            C_NUM_DAY_OVER_TO: {
                type: 'string',
                paramName: 'C_NUM_DAY_OVER_TO',
            },
            C_VALUE_FROM: {
                type: 'string',
                paramName: 'C_VALUE_FROM',
            },
            C_VALUE_TO: {
                type: 'string',
                paramName: 'C_VALUE_TO',
            },
            C_DATE_LOAN_FROM: {
                type: 'string',
                paramName: 'C_DATE_LOAN_FROM',
            },
            C_DATE_LOAN_TO: {
                type: 'string',
                paramName: 'C_DATE_LOAN_TO',
            },
            C_DATE_EXP_FROM: {
                type: 'string',
                paramName: 'C_DATE_EXP_FROM',
            },
            C_DATE_EXP_TO: {
                type: 'string',
                paramName: 'C_DATE_EXP_TO',
            },
            FROM: {
                type: 'string',
                paramName: 'FROM',
            },
            TO: {
                type: 'string',
                paramName: 'TO',
            },


        },
        list_outputs: {}
    },
    LIST_LOAN_DETAIL_HOME: {//4.31. Chi tiết hợp đồng vay cầm cố
        cmd: "GET_LOAN_DETAIL_HOME",
        channel: BOND_PARAM_CHANNEL,
        isTransformOutput: false,
        list_inputs: {
            C_ID: {
                type: 'string',
                paramName: 'C_ID',
                required: true
            },
        },
         list_outputs: {}
    },

}
module.exports = {
    friendlyName: "Bond exec front home",

    description: "",

    inputs: {
        userBroker: {
            type: 'string',
            required: true,
        },
        exec_name: {
            type: 'string',
            required: true,
        },
        params: {
            type: 'ref',
            //  required: true,
        },

    },

    exits: {},
    fn: async function (inputs, exits) {
        sails.log.info(prefix + "Bond exec front home inputs::::::", inputs);

        let { userBroker, exec_name, params } = inputs

        try {
            let paramRequest = {

            }
            //mapping param input by function name
            sails.log.error('exec_name ::::',exec_name);
            if (exec_name!=='') {
                // const objMappingParam = listMapingParam[exec_name]
                // const { cmd, list_inputs, channel, list_outputs, isTransformOutput } = objMappingParam
                // //begin check param input
                // for (const [key, value] of Object.entries(list_inputs)) {
                //     const { paramName, required, defaultsTo } = value

                //     if (required && (!params[key] || params[key].trim().length == 0)) {
                //         sails.log.error('Bond exec front home Invalid parameters ::::', exec_name, key);

                //         let err = await sails.helpers.formatExceptionError(
                //             "Invalid parameters !!"
                //         );
                //         return exits.success(err);
                //     } else {
                //         // console.log(" paramRequest[paramName]", paramRequest[paramName])

                //         paramRequest[paramName] = params[key] ? params[key] : defaultsTo ? defaultsTo : ""
                //     }
                // }
                //end check param input
                //------------------------------------//
                //begin check special param input
                
                //end check special param input
                //------------------------------------//
                //begin processing request
                paramRequest = params
                let cmd = exec_name
                let dataRequest = {
                    user: userBroker,
                    channel: BOND_PARAM_CHANNEL,
                    data: {
                        cmd: cmd,
                        param: paramRequest
                    }
                }
                sails.log.error('dataRequest ::::',dataRequest);
                
                var accessToken = await DBService.getBondApiToken();
                if (!accessToken) {
                    var resultAccessToken = await sails.helpers.tps.bondGetAccessToken();
                    if (resultAccessToken.ERR_CODE == 0 && resultAccessToken.DT) {
                        accessToken = resultAccessToken.DT;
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
                sails.log.warn('Bond exec front home result ::::', result);
                //end processing request
                //------------------------------------//
                //begin dung de build list output,sai xong thi comment lai
                // let logRespone = {}
                // for (const [key, value] of Object.entries(result.DT[0])) {

                //     logRespone[key] = {
                //         show: true,
                //         outputName: key
                //     }

                // }
                // sails.log.warn('Bond exec front logRespone ::::', logRespone);
                // //end dung de build list output,sai xong thi comment lai
                //------------------------------------//
                //begin processing output
                // if (isTransformOutput) {
                //     sails.log.error('Trung log test ========================', result.DT);
                //     sails.log.error('Trung log test ========================', result.DT.length);
                //     let newData
                //     if (result.DT.length > 0) {
                //         newData = result.DT.map((elem, i) => {
                //             let dataRespone = {

                //             }
                //             //begin processing special output
                //             if (exec_name == 'special_name') {

                //             }
                //             //end processing special output
                //             for (const [key, value] of Object.entries(list_outputs)) {
                //                 const { outputName, show } = value
                //                 if (show) {
                //                     dataRespone[outputName] = elem[key]
                //                 }
                //             }
                //             return dataRespone
                //         });
                //         sails.log.warn('Bond exec front Transform Output result ::::', newData);
                //     }
                //     else {
                //         newData = {}
                //     }


                //     delete result.DT
                //     result.DT = newData
                // }
                //end processing output
                //------------------------------------//
                return exits.success(result);

            } else {
                let err = await sails.helpers.formatExceptionError(
                    "Invalid parameters !"
                );
                return exits.success(err);
            }

        } catch (error) {
            sails.log.error('Bond exec front home exception ::::', exec_name, error);
            let resultException = await sails.helpers.formatExceptionError(error)
            return exits.success(resultException);
        }
        // All done.
    },
};
