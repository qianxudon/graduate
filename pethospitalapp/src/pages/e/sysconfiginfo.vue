<template>
    <view >

        <uni-section :title="sysconfig.name" type="line"></uni-section>

        <uni-list>
           <template v-for="cfgitem in sysconfig.cfgitems">
              <uni-list-item :title="cfgitem.title" link :to="'/pages/e/sysconfigitem?id='+cfgitem.id+'&cfgid='+sysconfig.id"  />
           </template>
        </uni-list>





    </view>
</template>

<script>
    import drapper from "../../util/drapper";
    import {HuiyuanPageBase} from "../../util/pagebase";

    export default {
        name: "sysconfiginfo",
        data(){
         return{
             id:1,
             hostHead:getApp().getHostHead(),
             sysconfig:{},

         }
        },
        onShow: function() {

            this.load();
        },
        methods: {
            async load() {
                let res = await drapper.myRequest({
                    url: "/admin/sysconfig/load",
                    data: {
                        id:1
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
                this.sysconfig = res.data;
            },

        }
    }
</script>

<style scoped>

</style>