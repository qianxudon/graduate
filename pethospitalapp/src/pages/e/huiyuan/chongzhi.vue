<template>
<view>
  <view class="account-wrapper">

    <view class="my">
      我的账户余额
    </view>
    <view class="unit">¥{{accountInfo.yue}}</view>
  </view>

    <view class="panel">
      <view class="body">

        <view class="strow">
          <view class="label">充值金额:</view>
          <view class="ct">
               <uni-easyinput v-model="fee" type="number" placeholder="请输入金额"></uni-easyinput>
          </view>
        </view>

      </view>

      <view class="footer">
        <button @click="submitHandler" class="ok-btn">确定</button>
      </view>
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
import {HuiyuanPageBase} from '../../../util/pagebase'
import drapper from '../../../util/drapper'
export default {
  name: "yue",
  data(){
    return {
      accountInfo:{},
      fee:100

    }
  },
  onReady(){
    new HuiyuanPageBase({page:this}).checkLogin();
  },
  methods:{
     async submitHandler(){
       let id = this.accountInfo.id;
       let res = await drapper.myRequest({
         url: "/admin/huiyuan/chongzhi",
         data:{
           id,
           fee:this.fee
         },
         method: 'POST'
       });
       console.log(res.data);
       new HuiyuanPageBase({
         page: this
       }).login(res.data);
       uni.showToast({
         title: '充值成功'
       }).then(res => {
         uni.redirectTo({
           url: "/pages/e/huiyuan/yue",
         });
       });
     }
  }
}
</script>

<style scoped>
.account-wrapper {
  width: 100%;
  background-color: #ffa66a;
  height: 400rpx;
  display: flex;
  align-items: center;
  text-align: center;
  justify-content: center;
  flex-direction: column;
  border-top: 2px solid #101212;
}

.account-wrapper .my {
  color: #fff;
  font-size: 30rpx;
}

.account-wrapper .unit {
  font-size: 42rpx;
  color: #fff;
}
</style>