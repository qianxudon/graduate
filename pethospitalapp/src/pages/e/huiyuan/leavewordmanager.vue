<template>
<view>
  <uni-section title="我咨询问题" type="line"></uni-section>


  <view class="lw-ct-wrap">
    <view class="hd">
      <view class="title">全部留言</view>
      <view class="subtitle">{{listLeaveword.length}}条</view>
    </view>
    <view class="bd">
      <view v-for="lw in listLeaveword" class="lw-item">
        <view class="img-area">
          <img :src="hostHead+lw.pbrphoto" class="image"/>

        </view>
        <view class="txt-area">
          <view class="title">
            <view class="prop">{{lw.pubren}}-{{lw.pbrname}}-->> {{lw.rpaccount}}-{{lw.rpname}} </view>

            <view> {{lw.pubtime}}</view>
          </view>
          <view class="data">
            {{lw.dcontent}}
          </view>


        </view>
        <view v-if="lw.state==2" class="reply-area">
          <view class="hd">
            <view class="prop">
              {{lw.rpname}}
            </view>
            <view class="prop">
              {{lw.replytime}}
            </view>
          </view>
          <view class="bd">

            <view class="img-area">
              <img :src="hostHead+lw.rpphoto" class="image"/>
            </view>
            <view class="txt-area">
              {{lw.replycontent}}
            </view>

          </view>
        </view>
        <view class="toolbar">
          <view @click="deleteHandler(lw.id)" class="btn danger">删除</view>
        </view>
      </view>
    </view>
    <view v-if="listLeaveword.length==0" class="no-record">
      <image class="image" src="/static/images/empty_order.png" />
      <view class="text">咱无相关留言</view>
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
import drapper from '../../../util/drapper'
import {HuiyuanPageBase} from '../../../util/pagebase'

export default {
    name: "leavewordmanager",
    data(){
      return {
        listLeaveword:[],
        hostHead:getApp().getHostHead()
      }
    },
    onReady(){
        new HuiyuanPageBase({page:this}).checkLogin();
        this.list();
    },
    methods:{
      async list () {

        let res = await drapper.myRequest({
          url: "/admin/leaveword/list",
          data: {
            hyid: this.accountInfo.id
          },
          method: 'POST'
        });
        console.log(res.data);
        if (res.stateCode < 0) {
          uni.showToast({
            title: res.data.des,
            icon: "none",
            mask: true
          });
          return;
        }
        this.listLeaveword = res.data;

      },
      async deleteHandler (id) {
        let res = await uni.showModal({
          title: "系统提示",
          content: "确定要删除"
        });
        if (!res[1].confirm) {
          return;
        }
        res = await drapper.myRequest({
          url: "/admin/leaveword/delete",
          data: {
            "ids[]": id
          },
          method: 'POST'
        });
        if (res.stateCode > 0) {
          this.list();
          uni.showToast({ title: "删除成功", icon: "success", mask: true });
        }
      }
    }
}
</script>
<style scoped>



  .lw-ct-wrap{
     background-color: #fff;
  }
  .lw-ct-wrap .hd{
    padding:12px 40px;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: flex-start;
  }
  .lw-ct-wrap .hd .title{
    color:#3f2469;
    padding-right: 22px;
  }
  .lw-ct-wrap .hd .subtitle{
    color:red;
  }
  .lw-ct-wrap .bd{
    padding:8px 12px;
  }
  .lw-ct-wrap .bd .lw-item{
    display: flex;
    padding-top: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e5e5e5;
    flex-wrap: wrap;
  }

  .lw-ct-wrap .bd .lw-item .img-area{

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  .lw-ct-wrap .bd .lw-item .img-area .image{
    width: 80px;
    height: 80px;
    border-radius: 50%;
  }

  .lw-ct-wrap .bd .lw-item .txt-area{

  }
  .lw-ct-wrap .bd .lw-item .txt-area>.title{
    width:100%;

    flex-wrap: nowrap;
    justify-content: space-between;
    padding: 12px 20px;
  }
  .lw-ct-wrap .bd .lw-item .txt-area>.title .prop{
    
    line-height: 22px;
    color: #333;
  }



  .lw-ct-wrap .bd .lw-item .txt-area .data{
    padding-left: 70px;
    line-height: 22px;
    color: #333;

  }

  .lw-ct-wrap .bd .lw-item  .reply-area{
    display: flex;
    padding-left:40px ;
    flex-direction: column;
    width: 100%;
  }
  .lw-ct-wrap .bd .lw-item  .reply-area>.hd{
    width:100%;
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    padding: 12px 20px;

  }

  .lw-ct-wrap .bd .lw-item  .reply-area>.hd .prop{
    padding-left: 70px;
    line-height: 22px;
    color: #333;
  }
  .lw-ct-wrap .bd .lw-item .reply-area>.bd{
    display: flex;
    width: 100%;
  }
  .lw-ct-wrap .bd .lw-item .reply-area>.bd .img-area{
    width:60px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .lw-ct-wrap .bd .lw-item .reply-area>.bd .img-area .image{
    width: 80px;
    height: 80px;
    border-radius: 50%;
  }
  .lw-ct-wrap .bd .lw-item .reply-area>.bd .txt-area{
    margin-top: 20px;
    padding-left:20px;
  }

  .lw-ct-wrap .bd .lw-item .toolbar{
    width: 100%;
    display: flex;

  }
  .lw-ct-wrap .bd .lw-item .toolbar .btn {
    width: 80px;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 7px 20px;
    font-size: 14px;
    font-weight: 600;
    border-radius: 6px;
    margin-left: 11px;
  }
  .lw-ct-wrap .bd .lw-item .toolbar .danger {
    background-color: #d9534f;
  }

  .replydlg {

    align-items: center;
    justify-content: center;
    padding: 15px;

    background-color: #fff;
  }

</style>