<template>
    <view>
        <uni-section title="我的宠物挂号" type="line"></uni-section>

        <view v-for="guahao in listGuahao" :key="guahao.id" class="table-list">
            <view class="hd">{{guahao.ddno}}

            </view>

            <view class="bd">


                <view class="desarea">


                    <view class="item">
                        <view class="label">订单号:</view>
                        <view class="text"> {{guahao.ddno}}</view>
                    </view>


                    <view class="item">
                        <view class="label">宠物医生:</view>
                        <view class="text"> {{guahao.doctorname}}--{{guahao.gno}}</view>
                    </view>


                    <view class="item">
                        <view class="label">宠物科室:</view>
                        <view class="text"> {{guahao.ksname}}</view>
                    </view>


                    <view class="item">
                        <view class="label">状态:</view>
                        <view class="text">

                            <text  v-if="guahao.state==1">等待付款</text>
                            <text  v-if="guahao.state==2">已付款</text>
                            <text  v-if="guahao.state==3">已就诊</text>
                            <text  v-if="guahao.state==8">已取消</text>

                        </view>
                    </view>


                    <view class="item">
                        <view class="label">费用(元):</view>
                        <view class="text"> {{guahao.fee}}¥</view>
                    </view>


                    <view class="item">
                        <view class="label">下单时间:</view>
                        <view class="text"> {{guahao.createtime}}</view>
                    </view>

                    <view class="item">
                        <view class="label">宠物主人:</view>
                        <view class="text"> {{guahao.hyname}}</view>
                    </view>

                    <view class="item">
                        <view class="label">说明:</view>
                        <view class="text"> {{guahao.des}}</view>
                    </view>


                </view>
            </view>
            <view class="toolbar">

                <view @click="deleteHandler(guahao.id)" class="btn danger">删除</view>
                <view v-if="guahao.state==1"  @click="cancelHandler(guahao.id)"  class="btn primary">取消</view>
                <navigator v-if="guahao.state==1" :url="'/pages/e/huiyuan/ghpayment?id='+guahao.id" class="btn danger">付款</navigator>
                <navigator   v-if="guahao.state==2" :url="'/pages/e/huiyuan/guahaodetails?id='+guahao.id" class="btn primary">详细</navigator>
            </view>


        </view>

        <view v-if="listGuahao.length==0" class="no-record">
            <image class="image" src="/static/images/empty_order.png"/>
            <view class="text">咱无相关挂号信息</view>
        </view>

        <view class="page2-tab-bar"></view>
        <view class="tab-bar">
            <view class="title">
                <navigator url="/pages/e/huiyuan/index" open-type="switchTab">我的</navigator>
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
                listGuahao: [],
                hostHead: getApp().getHostHead()
            }
        },
        methods: {
            async list() {
                const hyid = this.accountInfo && this.accountInfo.id;
                if (!hyid) {
                    return;
                }
                let res = await drapper.myRequest({
                    url: "/admin/guahao/list",
                    data: {
                        hyid: hyid,
                        ispaged: "-1"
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
                this.listGuahao = Array.isArray(res.data) ? res.data : [];

            },
            async deleteHandler(id) {
                let res = await uni.showModal({
                    title: "系统提示",
                    content: "确定要删除"
                });
                if (!res.confirm) {
                    return;
                }

                res = await drapper.myRequest({
                    url: "/admin/guahao/delete",
                    data: {
                        ids: id
                    },
                    method: 'POST'
                });
                if (res.stateCode > 0) {
                    this.list();
                    uni.showToast({title: "删除成功", icon: "success", mask: true});
                }

            },
            async cancelHandler(id) {
                let res = await uni.showModal({
                    title: "系统提示",
                    content: "确定要取消"
                });
                if (!res.confirm) {
                    return;
                }

                res = await drapper.myRequest({
                    url: "/admin/guahao/cancel",
                    data: {
                        id: id
                    },
                    method: 'POST'
                });
                if (res.stateCode > 0) {
                    this.list();
                    uni.showToast({title: "取消成功", icon: "success", mask: true});
                }

            }

        },
        onShow() {
            new HuiyuanPageBase({page: this}).checkLogin();
            if (this.accountInfo && this.accountInfo.id) {
                this.list();
            }
        },
        onReady() {
            new HuiyuanPageBase({page: this}).checkLogin();
            this.list();
        },
    }
</script>

<style scoped>

</style>