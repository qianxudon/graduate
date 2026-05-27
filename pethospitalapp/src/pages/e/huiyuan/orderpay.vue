<template>
    <view class="panel">

        <view class="body">
        <view class="order-list">

            <view class="bd">
                <view  class="item">
                    <view class="text-row">
                        <view>订单号:<text class="ddno">{{order.ddno}}</text></view>
                        <view class="state">
                            等待付款
                        </view>
                    </view>
                    <view v-for="shangpin in order.orderDetail"  :key="shangpin.spid"  class="good">
                        <view class="img-ar">
                            <image  :src="hostHead+shangpin.images[0]"/>
                        </view>
                        <view class="f2">
                            <view>{{shangpin.spname}}</view>

                            <view class="price">¥{{shangpin.price}}</view>
                        </view>
                        <view class="f3">
                            <view class="count">X{{shangpin.count}}</view>
                            <view class="totalfee">¥{{shangpin.totalprice}}</view>
                        </view>

                    </view>

                </view>

            </view>

        </view>

        <uni-forms-item label="支付密码" required name="paypwd">
            <uni-easyinput type="password" v-model="paypwd" placeholder="请输入密码" />
        </uni-forms-item>

         <view class="strow">
            <view class="label">实付款:¥{{order.totalfee}}</view>
            <view><button @click="paymentHandler" class="c-btn">结算</button></view>

        </view>

        </view>
        <view class="page2-tab-bar"></view>
        <view class="tab-bar">
            <view class="title">
                <navigator   url="/pages/e/huiyuan/ordermanager">我的订单</navigator>
            </view>
        </view>



    </view>
</template>

<script>
    import { HuiyuanPageBase } from '../../../util/pagebase'
    import drapper from '../../../util/drapper'

    export default {
        name: "orderpay",
        data(){
            return {
               order:{},
               hostHead:getApp().getHostHead(),
                paypwd:"",
                id:0
            }
        },
        methods:{
            async getOrderInfo () {
                let res = await drapper.myRequest({
                    url: "/admin/shorder/info",
                    data: {
                        id: this.id,
                        state: 1
                    },
                    method: "POST"
                });
                console.log(res.data);
                this.order= res.data;
            },
            async paymentHandler (e) {

                if (this.paypwd == "") {
                    uni.showModal({
                        title: "系统提示",
                        content: "请输入支付密码",
                        showCancel: false
                    });
                    return;
                }
                let id = this.id;
                let res = await drapper.myRequest({
                    url: "/admin/shorder/payment",
                    data: {
                        id: id,
                        paystyle: 1,
                        paypwd: this.paypwd
                    },
                    method: "POST"
                });

                if (res!=null&&res.stateCode < 0) {
                    uni.showModal({
                        title: "系统提示",
                        content: res.des,
                        showCancel: false
                    });
                    return;
                }
                console.log(res.data);
                uni.navigateTo({
                    url: "/pages/e/huiyuan/ordermanager"
                });



            },
        },
        onLoad (options) {
            console.log(options.id);
            this.id=options.id;
            this.getOrderInfo();
        },
        created() {
            new HuiyuanPageBase({page:this}).checkLogin();
        },


    }
</script>

<style scoped>
    page {
        height: 100%;
        background: #fff;
    }

    .no-order {
        width: 100%;
        height: 100%;
        text-align: center;
        background-color: #f2f2f2;
        box-sizing: border-box;
        padding-top: 88rpx;
    }

    .no-order .no-order-img {
        width: 220rpx;
        height: 220rpx;
        margin-bottom: -10rpx;
        margin-top: 30%;
    }

    .no-order .text {
        font-size: 28rpx;
        color: #999;
        text-align: center;
    }


    .navbar{
        height: 50px;
        line-height: 50px;
        width: 100%;
        position: fixed;
        z-index: 10;
        bottom: 0;
        background: #fff;
        display: flex;
        justify-content: space-between;
    }
    .navbar .title{
        color: #fff;
        font-size: 1.2em;
        text-align: center;
        font-weight: 100;
    }
    .navbar .price{
        line-height: 50px;
        font-size:1.4em;
        color: red;
        padding-left:52px ;
    }
    .navbar .t-btn{
        background: #000;
        color: #fff;
        border: none;
        margin-right: 50px;
    }
    .order-list{
        padding: 0px;
        margin-bottom: 50px;
    }
    .order-list .hd{
        height: 50px;
        line-height: 50px;
        background: #fff;
        display: flex;
    }
    .order-list .hd .item{
        width: 25%;
        text-align: center;

        font-size: 0.9em;
    }
    .order-list .hd .item .active{
        color: #000;
        border-bottom: 1px solid #000;
        font-weight: 600;
    }

    .order-list .bd .item{
        background: #fff;
        padding: 10px 10px;
        margin-top: 10px;
        position: relative;
    }
    .order-list .bd .item .text-row{
        font-size: 0.9em;
        color: #B1ACAC;
        display: flex;
        justify-content:space-between;
    }
    .order-list .bd .item .text-row .ddno{
        padding-left: 20px;
    }
    .order-list .bd .item .text-row .state{
        color: orangered;
    }
    .order-list .bd .item .good{
        position: relative;
        padding: 15px 0;
        display: flex;

    }
    .order-list .bd .item .good .img-ar{
        width:40%;
    }
    .order-list .bd .item .good .img-ar image {
        width: 100%;
        height: 118px;
    }
    .order-list .bd .item .good .f2{
        width: 43%;
        font-size: 0.9em;
        color: #000;
        padding-left:12px ;
    }
    .order-list .bd .item .good .f2 .oldprice{
        text-decoration: line-through;
        margin-top:12px ;
    }
    .order-list .bd .item .good .f2 .price{
        margin-top:12px ;
        color: orangered;
        font-size: 1.2em;
    }
    .order-list .bd .item .good .f3{
        width: 27%;
        text-align: center;


    }
    .order-list .bd .item .good .f3 .totalfee{
        font-size: 1.2em;
        margin-top: 2em;
        font-weight: 600;
    }
    .order-list .bd .item .good .toolbar, .order-list .bd .item .toolbar{

        position: absolute;
        bottom: 8px;
        right: 10px;
        display: flex;
        justify-content:flex-end;
    }
    .order-list .bd .item .good .toolbar .t-btn, .order-list .bd .item  .toolbar .t-btn{
        padding: 3px 0;
        font-size: 0.5em;
        width: 70px;
        margin-left: 22px;
    }

</style>