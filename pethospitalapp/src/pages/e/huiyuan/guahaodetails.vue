<template>
    <view>
        <uni-section title="查看挂号" type="line"></uni-section>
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



        },
        onShow() {
            let pages = getCurrentPages();
            let currentPage = pages[pages.length - 1];
            this.id = currentPage.options.id;
            new HuiyuanPageBase({page: this}).checkLogin();
            this.load();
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