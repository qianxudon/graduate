<template>
  <view>

    <uni-section title="用户登录" type="line"></uni-section>
    <view class="login-wrap">
      <form>
        <uni-forms-item  label="用户名:">
          <uni-easyinput v-model="accountname" type="text"></uni-easyinput>
        </uni-forms-item>
        <uni-forms-item  label="密码:">
          <uni-easyinput v-model="password" type="password"></uni-easyinput>
        </uni-forms-item>
         <button @click="loginHandler" class="c-btn">登录</button>
      </form>

      <view class="forgetpw-row">


        <navigator class="text" url="/pages/e/register"> 用户注册</navigator>

      </view>
    </view>

     <view class="tab-bar">
         <view class="title">
            <navigator open-type="switchTab" url="/pages/e/index">首页</navigator>
         </view>
     </view>
  </view>

</template>

<script>
import drapper from '../../util/drapper'
import {HuiyuanPageBase} from '../../util/pagebase'

export default {
   name: "login",
   data(){
     return {
       accountname: '',
       password: ''
     }
   },
  methods:{
     async loginHandler(){

       let accountname = this.accountname;
       let password = this.password;
       if (accountname == null || accountname == "") {
         uni.showToast({
           title: "请输入用户名",
           icon: "none"
         });
         return;
       }
       if (password == null || password == "") {
         uni.showToast({
           title: "请输入密码",
           icon: "none"
         });
         return;
       }
       let res = await drapper.myRequest({
         url: "/admin/huiyuan/login",
         data: {
           accountname,
           password
         },
         method: 'POST'
       });

       if (res==null) {
         uni.showToast({
           title: "接口异常",
           icon: "none",
           mask: true
         });
         return;
       }
       if (res.stateCode < 0) {
         uni.showToast({
           title: res.des,
           icon:"error"
         });
         return;
       }
       new HuiyuanPageBase({ page: this }).login(res.data);
       uni.switchTab({
         url: "/pages/e/huiyuan/index"
       });
     }
  }
}
</script>

<style scoped>
page{
  background-color: #fff;
}
.login-wrap{
   background-color: #fff;
   padding: 8px 12px;
}

.forgetpw-row{
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px 10px;
}
.forgetpw-row .text{
   padding:0rpx 42rpx;
}

.wechat-icon{

  width: 30px;
  height: 30px;
  border: 1px solid seagreen;
  border-radius: 50%;

}

.wechat-icon image{
  width: 30px;
  height: 30px;
}


</style>