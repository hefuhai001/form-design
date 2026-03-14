<template>
    <div class="panel-header-index">
        <el-row>
            <el-col :span="6">
                <slot name="logo">
                    <a target="_black">
                        <SvgIcon class="logo" name="logo" :size="35" color="#0662ac" />
                        <span class="title">form-create</span>
                    </a>
                </slot>
            </el-col>
            <el-col :span="8">
                <slot name="formName"></slot>
            </el-col>
            <el-col :span="10">
                <span class="buttons">
                    <slot name="controlButton"></slot>
                    <el-button v-if="clear" text size="small" icon="Delete" @click="handleClear">
                        {{ t('ngform.header.clear') }}
                    </el-button>
                    <el-button v-if="preview" text size="small" icon="View" @click="handlePreview">
                        {{ t('ngform.header.preview') }}
                    </el-button>
                    <el-button v-if="imp" text size="small" icon="Download" @click="handleImport">
                        {{ t('ngform.header.imp') }}
                    </el-button>
                    <el-button v-if="exp" text size="small" icon="Upload" @click="handleExport">
                        {{ t('ngform.header.exp') }}
                    </el-button>
                </span>
            </el-col>
        </el-row>

        <Preview v-if="previewVisible" ref="preview" />
        <Code v-if="codeVisible" ref="code" @imp="importData" />
    </div>
</template>

<script>
import Preview from './preview.vue'
import Code from './code.vue'
import LocalMixin from '../../locale/mixin.js'
import SvgIcon from '@/components/SvgIcon.vue'

export default {
    mixins: [LocalMixin],
    components: {
        SvgIcon,
        Preview,
        Code,
    },
    data() {
        return {
            previewVisible: false,
            codeVisible: false,
        }
    },
    props: {
        formTemplate: {
            type: Object,
        },
        // 按钮显示隐藏
        clear: {
            type: Boolean,
            default: true,
        },
        preview: {
            type: Boolean,
            default: true,
        },
        reder: {
            type: Boolean,
            default: true,
        },
        imp: {
            type: Boolean,
            default: true,
        },
        exp: {
            type: Boolean,
            default: true,
        },
    },
    methods: {
        handleClear() {
            this.$confirm(this.t('ngform.header.clear_prompt'), this.t('ngform.header.prompt'), {
                confirmButtonText: this.t('ngform.confirm'),
                cancelButtonText: this.t('ngform.cancel'),
                type: 'warning',
            }).then(() => {
                //this.$set(this.formTemplate , 'list' , [])
                this.formTemplate['list'] = []
            })
        },
        handlePreview() {
            this.previewVisible = true
            this.$nextTick(() => {
                this.$refs.preview.init(this.formTemplate)
            })
        },
        handleImport() {
            this.codeVisible = true
            this.$nextTick(() => {
                this.$refs.code.init(this.formTemplate, true)
            })
        },
        // 外部导入
        importData(codes) {
            this.$emit('importData', codes)
        },
        handleExport() {
            this.codeVisible = true
            this.$nextTick(() => {
                this.$refs.code.init(this.formTemplate)
            })
        },
    },
}
</script>

<style>
.panel-header-index {
    height: 100%;
}

.panel-header-index .logo,
.panel-header-index .title {
    float: left;
    font-weight: bold;
    color: #0662ac;
}

.panel-header-index .title {
    line-height: 40px;
    height: 40px;
    padding-left: 20px;
}

.panel-header-index .buttons {
    float: right;
    height: 40px;
    line-height: 40px;
}
.panel-header-index .buttons .el-button + .el-button {
    margin-left: 0px;
}
</style>
