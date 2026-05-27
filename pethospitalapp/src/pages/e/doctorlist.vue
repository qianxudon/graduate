<template>
  <view>
        <view class="page-hd">
            宠物医生
        </view>
        <view  class="good-cat">
               <view @click="typeClick(item.id,index)"  v-for="(item,index) in listType" :key="item.id" class="item" :class="{active:index==selectedIndex}" >{{item.name}}</view>
        </view>
       <view v-if="listDoctor.length>0"   class="classic-list">

            <view class="img-body">
                <view v-for="doctor in listDoctor" :key="doctor.id" class="item">
                    <navigator :url="'/pages/e/doctorinfo?id='+doctor.id">
                        <image class="image" :src="hostHead+doctor.photo"></image>
                        <view class="name">
                            {{doctor.gno}}--{{doctor.name}}
                        </view>
                        <view class="price">{{doctor.ghprice}}¥</view>
                    </navigator>
                </view>
            </view>
        </view>
        <view v-else class="no-record">
            <image class="image" src="/static/images/empty_order.png" />
            <view class="text">暂无相关宠物医生</view>
        </view>


    </view>
</template>

<script>
   import drapper from "../../util/drapper";
    export default {
        name: "list",
        data(){
          return {
             listDoctor:[],
             listType: [{ id: 0, name: "全部" }],
              selectedIndex: 0,
              typeId: 0,
              typeInited: false,
             hostHead:getApp().getHostHead()
          }
        },
        methods:{
            async list () {

                let data={
                        ispaged:"-1"
                 };
                 if(this.typeId!=0)
                     data.ksid=this.typeId;
                let res = await drapper.myRequest({
                    url: "/admin/doctor/list",
                    data,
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
                this.listDoctor = res.data || [];

            },
             async getType() {
                let res = await drapper.myRequest({
                    url: "/admin/keshi/list",
                    data:{
                      ispaged:"-1"
                    },
                    method: "POST"
                });
                if (res.stateCode < 0) {
                    return;
                }
                const types = res.data || [];
                this.listType = [{ id: 0, name: "全部" }].concat(types);
                if (!this.typeInited) {
                    this.typeId = 0;
                    this.selectedIndex = 0;
                    this.typeInited = true;
                }
            },
           typeClick(typeId,index) {
               this.selectedIndex=index;
               this.typeId=typeId;
               this.list();
            },
       },    
        
        async onShow(){
           await this.getType();
           await this.list();
        },
      
    }
</script>

<style scoped>

</style>
