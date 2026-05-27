<template>
<view>
  <view class="navbar">
      <view class="title"><navigator open-type="switchTab" url="/pages/e/huiyuan/index">我的</navigator></view>
  </view>
  <view class="order-list">
    <view class="hd">
      <view  @click="typeClick(index)" :class=" {item:true,active:index==selectedIndex}"   v-for="(item,index) in listType" > {{item.name}}</view>
    </view>
    <view v-if="listOrder.length>0" class="bd">
        <view v-for="(order,index) in listOrder"  :key="order.id" class="item">
            <view class="text-row">
                 <view>订单号:<text class="ddno">{{order.ddno}}</text></view>
                 <view class="state">
                    <text v-if="order.state==1">等待付款</text>
                    <text v-if="order.state==2">已付款</text>
                    <text v-if="order.state==5">已取消</text>
                 </view>
            </view>
            <view v-for="(shangpin,index) in  order.orderDetail" :key="shangpin.spid"  class="good">
              <view class="img-ar">
                <navigator :url="'/pages/e/shangpininfo?id='+shangpin.spid">
                    <image  :src="hostHead+shangpin.images[0]"/>
                </navigator>
              </view>
              <view class="f2">
                <view>{{shangpin.spname}}</view>

                <view class="price">¥{{shangpin.price}}</view>
                <view class="price">
                    <text v-if="shangpin.state==1">待付款</text>
                    <text v-if="shangpin.state==2">已付款</text>

                    <text v-if="shangpin.state==5">已取消</text>

                </view>
              </view>
              <view class="f3">
                 <view class="count">X{{shangpin.count}}</view>
                 <view class="totalfee">¥{{shangpin.totalprice}}</view>
              </view>
                <view class="toolbar">
                    <button v-if="shangpin.state==3"  @click="shouhuoHandler(order.id,shangpin.id)" class="t-btn c-btn">收货评价</button>

                </view>

            </view>
            <view class="toolbar">
              <button v-if="order.state==1" @click="navTo('/pages/e/huiyuan/cancelorder?id='+order.id)"  class="t-btn">取消订单</button>
              <button v-if="order.state==1" @click="navTo('/pages/e/huiyuan/orderpay?id='+order.id)"  class="t-btn c-btn">立即付款</button>
            </view>
        </view>

    </view>
      <view v-else  class="no-order">
          <image src="/static/images/empty_order.png" class="no-order-img"></image>
          <view class="text">还没有订单呢</view>
      </view>
  </view>



</view>
</template>

<script>
import {HuiyuanPageBase} from '../../../util/pagebase'
import drapper from '../../../util/drapper'
import WxParseImg from "../../../components/u-parse/components/wxParseImg";

export default {
   name: "ordermanager",
  components: {WxParseImg},
  data(){
     return{
       listOrder:[],
       selectedIndex: 0,
       hostHead:getApp().getHostHead(),
       state:1,
       listType: [
         { state: 1, name: "待付款" },
         { state: 2, name: "已付款" },
         { state: -1, name: "全部" }
       ]
     }

   },
  onReady(){
    new HuiyuanPageBase({page:this}).checkLogin();
    this.getOrders(1);
  },

   methods:{

     async getOrders (state) {
       let data={
           purchaser: this.accountInfo.id,
           ispaged:"-1"
       };
       this.state= state;
       if (state!=-1)
           data.state=state;
       let res = await drapper.myRequest({
         url: "/admin/shorder/list",
         data,
         method: "POST"
       });
       console.log("res.data=",res.data);
       let listOrder = res.data;
       listOrder.forEach(order => {
         [...order.orderDetail].forEach((od,index) => {
            if (this.state!=-1&&od.state!=this.state){
                order.orderDetail.splice(index, 1);
            }
         });
       });
       this.listOrder=listOrder;


     },
     typeClick (index) {
       let state = this.listType[index].state;
       this.selectedIndex=index;
       this.getOrders(state);
     },
     shouhuoHandler(orderId,oiid){
        uni.navigateTo({url:'/pages/e/huiyuan/oshouhuo?id='+orderId+"&oiid="+oiid});
     },
     thHandler(orderId,oiid){
         uni.navigateTo({url:'/pages/e/huiyuan/oshouhou?id='+orderId+"&oiid="+oiid});
     },
     navTo(url){
         uni.navigateTo({url:url});
     },
     viewshHandler(orderId,oiid){
         uni.navigateTo({url:'/pages/e/huiyuan/oshouhouinfo?id='+orderId+"&oiid="+oiid});
     }
   }
}
</script>

<style scoped>
page {
  height: 100%;
  background: #f7f4f4;
}

.no-order {
  width: 100%;
  height: 100%;
  text-align: center;
  background-color: #f2f2f2;
  box-sizing: border-box;
  padding-top: 88rpx;
}

.no-order .no-order-img {
  width: 220rpx;
  height: 220rpx;
  margin-bottom: -10rpx;
  margin-top: 30%;
}

.no-order .text {
  font-size: 28rpx;
  color: #999;
  text-align: center;
}


.navbar{
  height: 50px;
  line-height: 50px;
  width: 100%;
  position: fixed;
  z-index: 10;
  bottom: 0;
  background: #000;
}
.navbar .title{
  color: #fff;
  font-size: 1.2em;
  text-align: center;
  font-weight: 100;
}
 .order-list{
   padding: 0px;
   margin-bottom: 50px;
 }
  .order-list .hd{
    height: 50px;
    line-height: 50px;
    background: #fff;
    display: flex;
  }
  .order-list .hd .item{
    width: 20%;
    text-align: center;

    font-size: 0.9em;
  }
  .order-list .hd .item .active{
     color: #000;
     border-bottom: 1px solid #000;
     font-weight: 600;
  }

  .order-list .bd .item{
    background: #fff;
    padding: 10px 10px;
    margin-top: 10px;
    position: relative;
  }
  .order-list .bd .item .text-row{
      font-size: 0.9em;
      color: #B1ACAC;
      display: flex;
      justify-content:space-between;
  }
.order-list .bd .item .text-row .ddno{
    padding-left: 20px;
}
.order-list .bd .item .text-row .state{
     color: orangered;
}
.order-list .bd .item .good{
   position: relative;
   padding: 15px 0;
   display: flex;

}
  .order-list .bd .item .good .img-ar{
    width:40%;
  }
  .order-list .bd .item .good .img-ar image {
    width: 100%;
    height: 118px;
  }
  .order-list .bd .item .good .f2{
    width: 43%;
    font-size: 0.9em;
    color: #000;
    padding-left:12px ;
  }
.order-list .bd .item .good .f2 .oldprice{
   text-decoration: line-through;
   margin-top:12px ;
}
.order-list .bd .item .good .f2 .price{
    margin-top:12px ;
    color: orangered;
    font-size: 1.2em;
}
.order-list .bd .item .good .f3{
   width: 27%;
   text-align: center;


}
.order-list .bd .item .good .f3 .totalfee{
  font-size: 1.2em;
  margin-top: 2em;
  font-weight: 600;
}
  .order-list .bd .item .good .toolbar, .order-list .bd .item .toolbar{

    position: absolute;
    bottom: 8px;
    right: 10px;
    display: flex;
    justify-content:flex-end;
  }
  .order-list .bd .item .good .toolbar .t-btn, .order-list .bd .item  .toolbar .t-btn{
     padding: 3px 0;
     font-size: 12px;
     width: 70px;
     margin-left: 22px;
  }

</style>