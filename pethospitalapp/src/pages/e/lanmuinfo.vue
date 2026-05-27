<template>
<view>

    <view class="classic-list">
        <view class="title">
            <view class="text">{{lanmu.name}}</view>
        </view>
        <view class="imgtext-body">
            <view v-for="item in listXinxi" :key="item.id" class="item">
                <view class="hd">{{item.title}}</view>
                <view class="bd">
                     <navigator  :url="'/pages/e/xinxiinfo?id='+item.id">
                    <image class="image" :src="hostHead+item.images[0]"></image>
                    <view class="des">
                        {{item.abstact}}
                    </view>
                </navigator>
                </view>
            </view>

        </view>
    </view>

    <view class="tab-bar">
        <view class="title">
            <navigator url="/pages/e/index" open-type="switchTab">首页</navigator>
        </view>
    </view>
</view>
</template>

<script>
import drapper from "../../util/drapper";

export default {
      name: "lanmuinfo",
      data(){
         return {
            lanmu:{},
            hostHead:getApp().getHostHead(),
            listXinxi:[]
         }
      },
      onShow() {
        let pages = getCurrentPages();
        let currentPage = pages[pages.length - 1];
        let typeid = currentPage.options.lmid;
        this.getLanmu(typeid);
        this.getXinxis(typeid);

     },
      methods:{
          async getLanmu(columnId) {
              if (columnId==null)
                  return ;
              let res = await drapper.myRequest({
                  url: "/admin/lanmu/load",
                  data: {
                      id: columnId
                  },
                  method: 'POST'
              });

              if (res.stateCode < 0) {
                  uni.showToast({
                      title: res.des,
                      icon: "none",
                      mask: true
                  });
                  return;
              }
              this.lanmu = res.data;

          },
          async getXinxis(columnId) {
              if (columnId==null)
                  return ;
              let res = await drapper.myRequest({
                  url: "/admin/xinxi/list",
                  data: {
                      lmid: columnId,
                      "ispaged":"-1"
                  },
                  method: 'POST'
              });

              if (res.stateCode < 0) {
                  uni.showToast({
                      title: res.des,
                      icon: "none",
                      mask: true
                  });
                  return;
              }
              this.listXinxi = res.data;

          },

      }
}
</script>

<style scoped>
   page{
       height: 100%;
       background: #f7f4f4;
   }

</style>