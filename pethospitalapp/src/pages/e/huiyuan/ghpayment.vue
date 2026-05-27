<template>
    <view>
        <uni-section title="挂号付款" type="line"></uni-section>
        <view class="panel">

            <view class="body">


                <view class="strow">
                    <view class="label">订单号:</view>
                    <view class="ct">
                        {{guahao.ddno}}

                    </view>
                </view>


                <view class="strow">
                    <view class="label">宠物医生:</view>
                    <view class="ct">
                        {{guahao.doctorname}}--{{guahao.gno}}({{guahao.zcname}})

                    </view>
                </view>


                <view class="strow">
                    <view class="label">宠物科室:</view>
                    <view class="ct">
                        {{guahao.ksname}}

                    </view>
                </view>


                <view class="strow">
                    <view class="label">预约时间:</view>
                    <view class="ct">
                        {{guahao.yydate}}

                    </view>
                </view>


                <view class="strow">
                    <view class="label">状态:</view>
                    <view class="ct">

                        <text  v-if="guahao.state==1">等待付款</text>
                        <text  v-if="guahao.state==2">已付款</text>
                        <text  v-if="guahao.state==3">已就诊</text>
                        <text  v-if="guahao.state==8">已取消</text>

                    </view>
                </view>


                <view class="strow">
                    <view class="label">费用(元):</view>
                    <view class="ct">
                        {{guahao.fee}}¥

                    </view>
                </view>


                <view class="strow">
                    <view class="label">下单时间:</view>
                    <view class="ct">
                        {{guahao.createtime}}

                    </view>
                </view>



                <view class="strow">
                    <view class="label">宠物主人:</view>
                    <view class="ct">
                        {{guahao.hyname}}--{{guahao.hyaccount}}

                    </view>
                </view>


                <view class="strow">
                    <view class="label">说明:</view>
                    <view class="ct">
                        {{guahao.des}}

                    </view>
                </view>


                <uni-forms-item v-if="guahao.state==1" label="密码" required >
                    <uni-easyinput v-model="paypwd" type="password" placeholder="请输入支付密"/>
                </uni-forms-item>


                <view v-if="guahao.state==1" class="strow">
                    <view class="label"></view>
                    <view class="ct">
                        <button @click="payHandler"  class="c-btn">支付</button>
                    </view>
                </view>




            </view>


            <view class="page2-tab-bar"></view>
            <view class="tab-bar">
                <view class="title">
                    <navigator url="/pages/e/huiyuan/index" open-type="switchTab">我的</navigator>
                </view>

            </view>


        </view>
    </view>
</template>


<script>
    import drapper from "../../../util/drapper";
    import {HuiyuanPageBase} from "../../../util/pagebase";

    export default {
        name: "manager",
        data() {
            return {
                accountInfo: {},
                id: 0,
                guahao: {},
                paypwd:"",
                hostHead: getApp().getHostHead()
            }
        },
        methods: {
            async load() {

                let res = await drapper.myRequest({
                    url: "/admin/guahao/info",
                    data: {
                        id: this.id
                    },
                    method: 'POST'
                });
                console.log(res.data);
                if (res.stateCode < 0) {
                    uni.showToast({
                        title: res.des,
                        icon: "none",
                        mask: true
                    });
                    return;
                }
                this.guahao = res.data;

            },

            async payHandler(){

                console.log(this.paypwd);
                if (this.paypwd=="" ){
                    uni.showToast({
                        title: "亲，请输入支付密码",
                        icon: "none",
                        mask: true
                    });
                    return;
                }
                if (this.accountInfo.password!=this.paypwd ){
                    uni.showToast({
                        title: "密码不正确",
                        icon: "none",
                        mask: true
                    });
                    return;
                }
                let res = await drapper.myRequest({
                    url: "/admin/guahao/payment",
                    data: {
                        id: this.guahao.id,
                        paypwd:this.paypwd
                    },
                    method: 'POST'
                });
                if (res.stateCode < 0) {
                    uni.showToast({
                        title: res.des,
                        icon: "error"
                    });
                    return;
                }
                uni.showToast({
                    title: "支付成功"
                });
                uni.navigateTo({url: "/pages/e/huiyuan/guahaomanager"});





            }

        },
        onLoad(options) {
            if (options && options.id) {
                this.id = options.id;
            }
        },
        onShow() {
            if (!this.id) {
                let pages = getCurrentPages();
                let currentPage = pages[pages.length - 1];
                if (currentPage && currentPage.options && currentPage.options.id) {
                    this.id = currentPage.options.id;
                }
            }
            new HuiyuanPageBase({page: this}).checkLogin();
            if (this.id) {
                this.load();
            }
        }
    }
</script>

<style scoped>

    .link {
        color: #0A98D5;
        font-size: 16px;
        font-weight: 600;
    }
</style>