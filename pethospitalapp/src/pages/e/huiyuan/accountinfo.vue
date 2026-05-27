<template>
  <view>

    <view class="panel">
      <view class="title">我的账户
        <navigator url="/pages/e/huiyuan/modifyinfo" class="oper">编辑</navigator>
      </view>
      <view class="body">

        <view class="strow">
          <view class="label">账户:</view>
          <view class="ct">
            {{accountInfo.accountname}}({{accountInfo.name}})
          </view>
        </view>
        <view class="strow">
          <view class="label">性别:</view>
          <view class="ct">
            {{accountInfo.sex}}
          </view>
        </view>
        <view class="strow">
          <view class="label">电话:</view>
          <view class="ct">
            {{accountInfo.mobile}}
          </view>
        </view>
        <view class="strow">
          <view class="label">介绍:</view>
          <view class="ct">
            {{accountInfo.des}}
          </view>
        </view>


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
  import {HuiyuanPageBase} from '../../../util/pagebase'
  import drapper from '../../../util/drapper'
  export default {
    name: "modifyphoto",
    data(){
      return {
        accountInfo:{}
      }
    },
    onReady(){
      new HuiyuanPageBase({page:this}).checkLogin();
    },
    methods:{
      submitHandler(){

      }
    }
  }
</script>

<style scoped>

</style>