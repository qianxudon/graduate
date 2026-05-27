<template>
    <view class="mytab" v-show="show">
         <slot  />
    </view>
</template>

<script>
export default {
   name: "mytab",
   data(){
     return {
        seqIndex:0
     }
   },
   computed:{
     show(){
       this.root=this.getTabs();
       return this.root.active==this.seqIndex;
     }
   },
   props:{
     title: {
       type: String
     }
   },
   watch:{
     title(){
       console.log("title变化了");
     },
     immediate:true,
     deep:true
   },
   created(){
      this.root=this.getTabs();
      this.seqIndex=this.root.count++;
      this.root.tabs.push({title:this.title,seqIndex:this.seqIndex});
   },
   methods:{

     getTabs(name = 'mytabs') {
       let parent = this.$parent
       let parentName = parent.$options.name
       while (parentName !== name) {
         parent = parent.$parent
         if (!parent) return false
         parentName = parent.$options.name
       }
       return parent
     }
   }

}
</script>

<style scoped>

   .mytab{
     padding: 4rpx 4rpx;
   }
</style>