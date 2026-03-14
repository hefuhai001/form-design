import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
const app = createApp(App)
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
// 导入自定义组件
import components from './custom-form/index.js'
import NgFormElementPlus from '../packages/index.js'
const uploadConfig = {
    uploadUrl: '/common/upload',
    filePath: 'url',
    fileIdPath: '',
}
import 'virtual:svg-icons-register'

app.use(createPinia())
app.use(router)
app.use(ElementPlus, { locale: zhCn })
app.use(NgFormElementPlus, { locale: 'zh_CN', components: components, uploadConfig: uploadConfig }) //注册
app.mount('#app')
