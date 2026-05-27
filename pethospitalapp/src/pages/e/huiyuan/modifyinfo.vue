<template>
<view>
  <uni-section title="编辑账户信息" type="line"></uni-section>
  <view class="panel">

    <view class="body">
      <uni-forms ref="huiyuanForm"  :modelValue="accountInfo">
        <view class="strow">
          <view class="label">账户:</view>
          <view class="ct">
            {{accountInfo.accountname}}({{accountInfo.name}})
          </view>
        </view>
        <view class="strow">
          <view class="label">性别:</view>
          <view class="ct">
            <view class="uni-list">
              <radio-group @change="sexChange">
                <label class="uni-list-cell uni-list-cell-pd" >
                  <view>
                    <radio value="男" :checked="accountInfo.sex=='男'" />
                  </view>
                  <view>男</view>
                </label>
                <label class="uni-list-cell uni-list-cell-pd" >
                  <view>
                    <radio value="女" :checked="accountInfo.sex=='女'" />
                  </view>
                  <view>女</view>
                </label>
              </radio-group>
            </view>
          </view>
        </view>
        <uni-forms-item label="姓名" required name="mobile">
          <uni-easyinput type="text" v-model="accountInfo.name" placeholder="请输入电话" />
        </uni-forms-item>
        <uni-forms-item label="电话" required name="mobile">
          <uni-easyinput  type="text" v-model="accountInfo.mobile" placeholder="请输入电话" />
        </uni-forms-item>
        <uni-forms-item label="自我介绍" name="introduction">
          <uni-easyinput type="textarea" v-model="accountInfo.des" placeholder="请输入自我介绍" />
        </uni-forms-item>

      </uni-forms>

    </view>
    <view class="footer">
      <button @tap="submitHandler()" class="ok-btn">确定</button>
    </view>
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
import { HuiyuanPageBase } from '../../../util/pagebase'
import drapper from '../../../util/drapper'

export default {
    name: "modifyinfo",
    data(){
      return {
        accountInfo:{},
        rules:{
          name:{
            rules:[{
              required: true,
              errorMessage: '姓名不能为空'
            }]
          },
          mobile:{
            rules:[{
              required: true,
              errorMessage: '手机号不能为空'
            }]
          }
        }

      }
    },
    methods:{
      onReady(){
        this.$refs.huiyuanForm.setRules(this.rules);
        new HuiyuanPageBase({page:this}).checkLogin();
      },
      sexChange(evt){
        console.log("evt",evt.detail.value);
        this.accountInfo.sex=evt.detail.value;
      },
     async submitHandler(){
       try {
         await this.$refs.huiyuanForm.validate();
         let res = await drapper.myRequest({
           url: "/admin/huiyuan/modifyinfo",
           data: {
             accountname: this.accountInfo.accountname,
             name: this.accountInfo.name,
             mobile: this.accountInfo.mobile,
             sex: this.accountInfo.sex,
             des: this.accountInfo.des
           },
           method: 'POST'
         });
         if (res.stateCode < 0) {
           uni.showToast({
             title: res.data.des,
             icon: "none",
             mask: true
           });
           return;
         }
         new HuiyuanPageBase().login(res.data);
         uni.showToast({
           title: "账户修改成功",
           icon: "none",
           mask: true
         });
       }catch (e){
         console.log(e);
       }
      }
    }
}
</script>

<style scoped>
page{
  background-color: #fff;
  height: 100%;
}
.uni-list-cell {
  justify-content: flex-start
}
.row-wrap{
  padding:12px 15px;
  border-bottom: 1px solid #74797b14;

}
.row-wrap>.title{
  margin: 0;
  font-weight: 400;
  font-size: 14px;
  color: #9E9E9E;
  padding:12rpx;

}
.row-wrap >.body{
  margin-top:24rpx;
}
.common-radio{
  margin-bottom: 18px;
}
</style>