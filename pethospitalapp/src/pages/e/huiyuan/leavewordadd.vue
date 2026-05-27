<template>
<view>

    <form @submit="submitHandler" >
        <view class="panel">
            <view class="title">投诉建议</view>

            <view class="body">

                <view  class="des">
			        <textarea name="dcontent" v-model="leaveword.dcontent"  class="border"  placeholder="内容" >
			        </textarea>

                </view>
            </view>
            <view class="footer">
                <button form-type="submit" class="c-btn">确定</button>
            </view>

            <view class="tab-bar">
                <view class="title">
                    <navigator open-type="switchTab" url="/pages/e/index">首页</navigator>
                </view>
            </view>
        </view>
    </form>

</view>
</template>

<script>
import {HuiyuanPageBase} from "../../../util/pagebase";
import drapper from "../../../util/drapper";

export default {
     name: "leavewordadd",
     data(){
         return {
             actiontype:'save',
             accountInfo:{},
             leaveword:{},
             id:0,
             rules: {
                 dcontent: {required:true,messages:{required:'请输入留言信息'}},
             },
         }
     },
     methods:{

         async submitHandler(e){

             let res= this.myValidator.valid(this.leaveword);
             if (!res)
                 return;
             let url="/admin/leaveword/"+this.actiontype;
             let data=this.leaveword;
             data.hyid=this.accountInfo.id;
             res = await drapper.myRequest({
                 url,
                 data,
                 method: 'POST'
             });
             if (res!=null&&res.stateCode<0) {
                 uni.showToast({title: res.des});
                 return ;
             }
             uni.navigateTo({url:"/pages/e/huiyuan/leavewordmanager"});

         },
         async load () {
             let id = this.id;
             if (id==null){
                 return ;
             }
             this.actiontype="update";
             let res = await drapper.myRequest({
                 url: '/admin/leaveword/load',
                 data: {
                     "id": id
                 }
             });
             if (res!=null&&res.stateCode<0){
                 uni.showToast({title:res.des,icon:'none'});
                 return ;
             }
             this.leaveword = res.data;


         },
     },
     onShow(){
         new HuiyuanPageBase({
             page: this
         }).checkLogin();

         let pages = getCurrentPages();
         let page = pages[pages.length - 1];
         this.id = page.options.id;
         if (this.id != null)
             this.load();
         this.myValidator.setRules(this.rules);
     }


}
</script>

<style scoped>

</style>