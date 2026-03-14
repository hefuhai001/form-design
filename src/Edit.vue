<template>
    <div style="padding: 20px">
        <ng-form-build ref="formBuildRef" :models="models" :config="config" :formTemplate="form" />

        <div style="text-align: center">
            <el-button type="primary" size="small" @click="dataFormSubmit()">提交</el-button>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import NgFormBuild from '../packages/form-design/build.vue'

const formBuildRef = ref(null)
const form = ref({
    list: [
        {
            type: 'input',
            options: {
                type: 'text',
                placeholder: '请输入',
                clearable: false,
                hidden: false,
                disabled: false,
            },
            label: '输入框',
            labelWidth: -1,
            width: '100%',
            span: 24,
            model: 'aaa',
            key: 'input_17264516163102',
            rules: [
                {
                    required: false,
                    message: '必填项',
                    trigger: ['blur'],
                },
            ],
            dynamicLabel: false,
        },
        {
            type: 'uploadImg',
            event_: false,
            listen_: false,
            options: {
                action: 'https://netopt.net/api/file/upload',
                responseFileUrl: 'url',
                listType: 'picture-card',
                limitSize: 10,
                defaultValue: [],
                multiple: false,
                limit: 3,
                hidden: false,
                disabled: false,
                uploadHidden: false,
                headers: [
                    {
                        value: '959a45443a32d55a679c424b0b2867ed',
                        label: 'token',
                    },
                ],
            },
            label: '上传图片',
            labelWidth: -1,
            width: '100%',
            span: 24,
            model: 'bbb',
            key: 'uploadImg_17264516151432',
            rules: [
                {
                    required: false,
                    message: '必填项',
                    trigger: ['blur'],
                },
            ],
            dynamicLabel: false,
        },
    ],
    config: {
        labelPosition: 'left',
        labelWidth: 100,
        size: 'default',
        outputHidden: true,
        hideRequiredMark: false,
        syncLabelRequired: true,
        labelSuffix: '',
        customStyle: '',
    },
})

const config = ref({
    httpConfig: (config) => {
        config.baseURL = 'https://www.netopt.net/netopt-admin'
        if (config.headers) {
            config.headers['Authorization'] = 'Bearer ' + ''
        }

        return config
    },
})

// 标记历史数据
const models = ref({
    aaa: '111',
})

const dataFormSubmit = () => {
    const models = this.$refs.formBuild.getData()
    console.log('表单提交:', JSON.stringify(models))
}

onMounted(() => {
    setTimeout(() => {
        models.value = {
            aaa: '2222',
            bbb: [],
        }
    }, 2000)
})
</script>
