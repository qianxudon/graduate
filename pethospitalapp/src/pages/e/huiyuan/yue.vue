<template>
<view>

  <view class="account-wrapper">

    <view class="my">
      我的账户余额
    </view>
    <view class="unit">¥{{accountInfo.yue}}</view>
  </view>

  <view class="user-menu-wrap">
    <uni-list>
      <uni-list-item title="充值" link to="/pages/e/huiyuan/chongzhi"/>
    </uni-list>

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
      accountInfo:{}
    }
  },
  onReady(){
    new HuiyuanPageBase({page:this}).checkLogin();
  },
  onShow(){

    this.info();

  },
  methods:{
    async info () {

      new HuiyuanPageBase({page:this}).checkLogin();
      let account=new HuiyuanPageBase({
        page: this
      }).getAccountInfo();
      let res = await drapper.myRequest({
        url: "/admin/huiyuan/info",
        data:{id:account.id},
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
      this.accountInfo = res.data;

    },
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
