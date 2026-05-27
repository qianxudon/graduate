<template>
    <view >
        <uni-section title="结果提示" type="line"></uni-section>

        <view class="no-record">
            <evan-icons type="check" color="red" size="32"></evan-icons>
             预定结果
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
    import drapper from "../../util/drapper";
    import {HuiyuanPageBase} from "../../util/pagebase";


    export default {
        name: "ydres",

        data(){
         return{
             id:1,
             accountInfo:{},
             hostHead:getApp().getHostHead()

         }
        },
        onLoad(){
            new HuiyuanPageBase({ page: this }).checkLogin();

        },
       async onShow() {
            let pages = getCurrentPages();
            let currentPage = pages[pages.length - 1];
        },
        methods: {

        }
    }
</script>

<style scoped>
    .wrap {
        height: 100%;

        padding:8px 20px;
        box-sizing: border-box;
        background-color: #fff;
    }

</style>