<template>
<view>
  <view v-if="accountInfo!=null" class="user-hd">
    <view class="login-wrap">
      <view class="p1">
        <view class="avatar-wrap">
          <navigator url="/pages/e/huiyuan/modifyphoto"  open-type="navigate">
            <image
                    class="image"
                    :src="accountInfo.touxiang"
                    mode='widthFix'></image>
          </navigator>
        </view>
        <view class="other-wrap">
          <view>{{accountInfo.accountname}}</view>
          <view>{{accountInfo.name}}</view>
        </view>
      </view>


    </view>

  </view>

  <view v-else class="user-hd">
    <view class="not-login-wrap">
      <image class="blank-img" src="/static/images/u704.png"></image>
      <view class="oper">
        <navigator url="/pages/e/login" class="item">登录</navigator>
        <navigator url="/pages/e/register" class="item">注册</navigator>
      </view>
    </view>

  </view>
  <view>
    <view class="example-body">

      <uni-grid :column="3"  :show-border="true" :square="true">
          <uni-grid-item :index="1" >

            <view  @click="goTo('/pages/e/huiyuan/accountinfo',)"   class="grid-item-box">
              <evan-icons size="30" type="paper-plane"/>
              <text class="text">账户信息</text>
            </view>

        </uni-grid-item>

        <uni-grid-item :index="4" >

          <view  @click="goTo('/pages/e/huiyuan/modifypw')"   class="grid-item-box">
            <evan-icons size="30" type="external-link"/>
            <text class="text">修改密码</text>
          </view>

        </uni-grid-item>
        <uni-grid-item :index="4" >

          <view  @click="goTo('/pages/e/huiyuan/modifyinfo')"   class="grid-item-box">
            <evan-icons size="30" type="plus"/>
            <text class="text">编辑账户</text>
          </view>

        </uni-grid-item>


        <uni-grid-item   :index="5"  >
          <view @click="goTo('/pages/e/huiyuan/yue')" class="grid-item-box">
            <evan-icons size="30" type="tv"/>
            <view class="text">我的余额</view>
          </view>
        </uni-grid-item>
        <uni-grid-item   :index="6" >

          <view @tap="exitHandler" class="grid-item-box">
            <uni-icons size="30" type="contact-filled"/>
            <view class="text">退出</view>
          </view>

        </uni-grid-item>

      </uni-grid>
    </view>
    <uni-list>

      <uni-list-item title="我的宠物医院服务" link to="/pages/e/huiyuan/guahaomanager"  />
      <uni-list-item title="我的服务订单" link to="/pages/e/huiyuan/ordermanager"  />
      <uni-list-item title="我的消息" link to="/pages/e/huiyuan/leavewordmanager"  />


    </uni-list>

  </view>
  <view class="page2-tab-bar"></view>

</view>
</template>

<script>
import {HuiyuanPageBase } from "/src/util/pagebase"
import accountinfo from "./accountinfo";
import EvanIcons from "../../../components/evan-icons/evan-icons";
import drapper from "../../../util/drapper";
export default {
   name: "index",
  components: {EvanIcons},
  data(){
     return {
       accountInfo:{},

     }
   },
   methods:{
     async exitHandler(){
       let res=await uni.showModal({
         title: '系统提示',
         content:"确定要退出"
       });
       console.log("res",res);
       if(res[1].confirm){
         new HuiyuanPageBase().logout().checkLogin();
       }
     },
     goTo(url,openType){
       if (openType!=null)
          uni.switchTab({url});
       else
          uni.navigateTo({url});
     },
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
   },
   onShow(){

     this.info();

   },
   created () {

   },
   computed:{

   },
   watch:{
     accountInfo(newVal){
       let hostHead=getApp().getHostHead();
       if (this.accountInfo==null||this.accountInfo.touxiang==null)
         return this.accountInfo;
       if(!(this.accountInfo.touxiang.startsWith("http://") || this.accountInfo.touxiang.startsWith("https://")))
          this.accountInfo.touxiang= hostHead+this.accountInfo.touxiang;
       return this.accountInfo;
     },

   }
}
</script>

<style lang="scss" scoped>
.user-hd {
  width: 100%;
  background-color: $bkColor;
  border-top: 2px solid #101212;
  height: 400rpx;

}

.not-login-wrap {
  background-color:$themeColor;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

.not-login-wrap .blank-img {
  width: 148rpx;
  height: 148rpx;
  border-radius: 50%;
  overflow: hidden;
}

.not-login-wrap .oper {
  color: #fff;
  display: flex;
  margin-top: 32rpx;
}

.not-login-wrap .oper .item {
  margin-right: 18rpx;
}

.login-wrap {
  background-color: $bkColor;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

.p1{
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
}

.p2{
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
}
.p2 .jifen{
   color: #ff3333;
   font-weight: 600;
}
 .avatar-wrap {
  width: 148rpx;
  height: 148rpx;
  border: 4rpx rgba(255, 255, 255, 0.8) solid;
  border-radius: 74rpx;
  overflow: hidden;
  margin-left: 36rpx;
  display: inline-block;
}

 .avatar-wrap .image {
  width: 100%;
}

 .other-wrap {
  display: inline-block;
  font-size: 24rpx;
  padding-top: 25rpx;
  padding-left: 15rpx;
  vertical-align: top;
  color: #fff;
}

.user-menu-wrap {
  width: 100%;
  height: 800rpx;
  background-color: #fff;
}


.image {
  width: 50rpx;
  height: 50rpx;
}

.text {
  font-size: 26rpx;
  margin-top: 10rpx;
}

.grid-item-box {
  flex: 1;
  // position: relative;
  /* #ifndef APP-NVUE */
  display: flex;
  /* #endif */
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 15px 0;
}
</style>