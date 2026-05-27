<template>
    <view >
        <uni-section title="挂号提示" type="line"></uni-section>

        <view class="no-record">
            <evan-icons type="check" color="red" size="32"></evan-icons>
             宠物医院服务成功
            <navigator v-if="guahaoId" :url="'/pages/e/huiyuan/ghpayment?id='+guahaoId" class="pay-link">去付款</navigator>
            <navigator v-else url="/pages/e/huiyuan/guahaomanager" class="pay-link">去付款（我的预约）</navigator>
            <navigator url="/pages/e/huiyuan/guahaomanager" class="pay-link">我的宠物医院服务</navigator>
        </view>


        <view class="page2-tab-bar"></view>

        <view class="tab-bar">
            <view class="title">
                <navigator url="/pages/e/doctorlist" open-type="switchTab">宠物医院服务</navigator>
            </view>
        </view>


    </view>
</template>

<script>
    import {HuiyuanPageBase} from "../../util/pagebase";

    export default {
        name: "ghres",
        data(){
         return{
             guahaoId: "",
         }
        },
        onLoad(options) {
            new HuiyuanPageBase({ page: this }).checkLogin();
            if (options && options.id) {
                this.guahaoId = options.id;
            }
        },
    }
</script>

<style scoped>
    .pay-link {
        display: block;
        margin-top: 24rpx;
        color: #0A98D5;
        font-size: 32rpx;
        text-align: center;
    }
</style>
