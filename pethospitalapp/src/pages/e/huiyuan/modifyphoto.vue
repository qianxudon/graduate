<template>
    <view>

        <uni-section title="编辑头像" type="line">{{accountInfo.accountname}}({{accountInfo.name}})</uni-section>

        <view class="panel">

            <view class="body">
                <dw-upload :host-head="hostHead" @change="changeHandler" :count="1" v-model="touxiang"></dw-upload>
            </view>
            <view class="footer">
                <button @tap="submitHandler()" class="ok-btn">确定</button>
            </view>
        </view>

        <view class="page2-tab-bar"></view>
        <view class="tab-bar">
            <view class="title">
                <navigator open-type="switchTab" url="/pages/e/index">首页</navigator>
            </view>
        </view>

    </view>


</template>

<script>
    import {HuiyuanPageBase} from '../../../util/pagebase'
    import drapper from '../../../util/drapper'

    export default {
        name: "modifyphoto",
        data() {
            return {
                accountInfo: {
                   touxiang:""
                },
                hostHead: getApp().getHostHead(),
                imageValue: [],
                touxiang:"",

            }
        },
        onReady() {
            new HuiyuanPageBase({page: this}).checkLogin();
        },
        methods: {
            async submitHandler() {

                let res = await drapper.myRequest({
                    url: "/admin/huiyuan/modifyphoto",
                    data: {
                        id: this.accountInfo.id,
                        touxiang:this.touxiang
                    },
                    method: 'POST'
                });
                if (res.stateCode < 0) {
                    uni.showToast({title: res.data.des, icon: "none", mask: true});
                    return;
                }
                console.log("res.data",res.data);

                new HuiyuanPageBase().login(res.data);
                uni.showToast({title: "头像修改成功", icon: "none", mask: true});
                uni.switchTab({
                    url: '/pages/e/huiyuan/index'
                });

            },
            changeHandler(val){
                console.log("val",val);
                this.touxiang = val;
            }

        }
    }
</script>

<style scoped>

</style>