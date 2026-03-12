import { $t, t } from './index'
import { cloneDeepAndFormat, dynamicFun } from '../utils/index.js'

export default {
    methods: {
        cloneDeepAndFormat,
        $t,
        t(...args) {
            return t.apply(this, args)
        },
        getLabel(v) {
            if (typeof v == 'function') {
                return v()
            }
            return v
        },
        getDynamicLabel(v, models) {
            if (typeof v == 'function') {
                return v()
            } else {
                // 尝试转换为函数
                try {
                    return dynamicFun(v, models)
                } catch (error) {
                    return v
                }
            }
        },
    },
}
