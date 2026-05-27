<template>
  <view>
    <uni-section title="我的账户设置" type="line"></uni-section>
    <view class="example-body">

      <uni-grid :column="3" :show-border="true" :square="true">
        <uni-grid-item   :index="1" >
          <navigator url="/pages/e/huiyuan/modifypw">
            <view class="grid-item-box">
              <uni-icons size="30" type="locked-filled"/>
              <text class="text">修改密码</text>
            </view>
          </navigator>
        </uni-grid-item>
        <uni-grid-item   :index="2" >
          <navigator url="/pages/e/huiyuan/modifyinfo">
            <view class="grid-item-box">
              <uni-icons size="30" type="compose"/>
              <text class="text">编辑账户</text>
            </view>
          </navigator>
        </uni-grid-item>
        <uni-grid-item   :index="3" >
          <navigator url="/pages/e/huiyuan/accountinfo">
            <view class="grid-item-box">
              <uni-icons size="30" type="contact-filled"/>
              <text class="text">账户信息</text>
            </view>
          </navigator>
        </uni-grid-item>
        <uni-grid-item   :index="4" >

            <view @tap="exitHandler" class="grid-item-box">
              <uni-icons size="30" type="contact-filled"/>
              <text class="text">退出</text>
            </view>

        </uni-grid-item>


      </uni-grid>
    </view>


    <view class="page2-tab-bar"></view>
    <view class="tab-bar">
      <view class="title">
        <navigator open-type="switchTab" url="/pages/e/huiyuan/index">我的</navigator>
      </view>
    </view>


  </view>
</template>

<script>
import {HuiyuanPageBase} from '../../../util/pagebase'

export default {
  name: 'setting',
  data(){
    return {

    }
  },
  onReady(){
    new HuiyuanPageBase({page:this}).checkLogin();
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
     }
  }
}
</script>

<style lang="scss" scoped>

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