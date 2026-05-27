<template>

  <view class="panel">
    <view class="title">修改密码</view>
    <view class="body">
      <uni-forms ref="huiyuanForm"  :modelValue="huiyuan">
        <uni-forms-item label="原始密码" required name="oldpwd">
          <uni-easyinput type="password" v-model="huiyuan.password" placeholder="请输入姓名" />
        </uni-forms-item>
        <uni-forms-item label="新密码" required name="newpwd">
          <uni-easyinput type="password" v-model="huiyuan.newpwd" placeholder="请输入新密码" />
        </uni-forms-item>
        <uni-forms-item label="确认密码" required name="newpwd2">
          <uni-easyinput type="password" v-model="huiyuan.newpwd2" placeholder="请输入确认密码" />
        </uni-forms-item>

      </uni-forms>

    </view>
    <view class="footer">
      <button @tap="submitHandler()" class="ok-btn">确定</button>
    </view>

    <view class="page2-tab-bar"></view>
    <view class="tab-bar">
      <view class="title">
        <navigator  url="/pages/e/huiyuan/setting">我的设置</navigator>
      </view>
    </view>
  </view>
</template>

<script>
import {HuiyuanPageBase} from '../../../util/pagebase'
import drapper from '../../../util/drapper'

export default {
  name: 'modifypw',
  data(){
    return {
      huiyuan: {
        oldpwd: '',
        newpwd: '',
        newpwd2: '',
      },
      accountInfo:{},
      rules: {
        oldpwd: {
          rules: [{
            required: true,
            errorMessage: '密码不能为空'
          }]
        },
        newpwd: {
          rules: [{
            required: true,
            errorMessage: '确认密码不能为空'
          }]
        },
        newpwd2: {
          rules: [{
            required: true,
            errorMessage: '二次确认密码不能为空'
          },{
            validateFunction: (rule, value, data, callback)=>{

              if(value!=data.newpwd) {
                callback("两次输入密码不一致");
                return false;
              }
              return true;
            }
          }]
        },
      }
    }
  },

  onReady(){
    new HuiyuanPageBase({page:this}).checkLogin();
    console.log("onReady");
    this.$refs.huiyuanForm.setRules(this.rules);
  },
  methods:{
    async submitHandler(){
      try {
        await this.$refs.huiyuanForm.validate();

        if(this.huiyuan.oldpwd!=this.accountInfo.password){
          uni.showToast({ title:'原始密码输入不正确', icon: "none", mask: true });
          return;
        }
        let res = await drapper.myRequest({
          url: "/admin/huiyuan/modifypwd",
          data: {
            accountname: this.accountInfo.accountname,
            newpwd: this.huiyuan.newpwd,
            oldpwd: this.huiyuan.oldpwd
          },
          method: 'POST'
        });
        if (res.stateCode < 0) {
          uni.showToast({ title: res.data.des, icon: "none", mask: true });
          return;
        }
        uni.showToast({ title: "密码修改成功", icon: "none", mask: true });

      }catch (e){
        console.log('表单错误信息：', e);
      }
    }
  }
}
</script>

<style scoped>

</style>