<template>
   <view class="mytabs">
      <view class="tab-hd">
        <view :class="{'item':true,'active':active==index}"
            @tap="clickHandler(index)" class="item" v-for="(item,index) in tabs" :key="index">{{item.title}}</view>
      </view>
      <view class="tab-bd">
        <slot></slot>
      </view>
   </view>

</template>

<script>
export default {
    name: "mytabs",
    data(){
      return {
        active:0,
        count:0
      }
    },
    props:{
      tabs:{
        type:Array,
        default(){
          return []
        }
      }

    },
    computed:{

    },
    watch:{
      tabs(newVal){
         //console.log("内容更新了",this.tabs);
      }
    },
    methods:{
       updateTabs(){
         console.log("执行更新tabs");
         this.tabs=this.$children.map(child=>{
           return child.$data;
         });
       },
       clickHandler(index){
          this.active=index;
          //console.log("当前激活=",this.active);
          this.$emit("change",this.tabs[this.active]);
       }
    }
}
</script>

<style scoped>
   .mytabs .tab-hd{
     background-color: #ffffff;
     height: 88upx;
     font-size: 28upx;
     display: flex;
     justify-content: space-around;
     box-sizing: border-box;
     border-top: 2upx solid #dddddd;
     border-bottom: 2upx solid #dddddd;
     min-width: 100%;
     overflow-x: auto;
   }
   .mytabs .tab-hd .item{
     line-height: 48upx;
     padding: 20upx;
     min-width: 100upx;
     text-align: center;
   }
   .mytabs .tab-hd .active{
     position: relative;
     color: #3682FF;
   }
   .mytabs .tab-hd .active:after{
     content: "";
     position: absolute;
     bottom: 0;
     left:50%;
     transform: translateX(-50%);
     width: 100%;
     border-bottom: 4upx solid #3682FF;
     animation: test ease 1 1.5s;
   }
   .mytabs .tab-bd{

   }
</style>