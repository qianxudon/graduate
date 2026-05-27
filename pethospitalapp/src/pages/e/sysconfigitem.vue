<template>
    <view >

        <uni-section :title="sysconfigitem.title" type="line"></uni-section>

        <view class="dcontent">
            <u-parse :content="sysconfigitem.dcontent"></u-parse>
        </view>

        <view class="page2-tab-bar"></view>
        <view class="tab-bar">
            <view class="title">
                <navigator  url="/pages/e/sysconfiginfo" open-type="switchTab">宠物医院介绍</navigator>
            </view>

        </view>
    </view>
</template>

<script>
    import drapper from "../../util/drapper";
    import {HuiyuanPageBase} from "../../util/pagebase";

    export default {
        name: "sysconfigitem",
        data(){
         return{
             id:1,
             cfgid:1,
             hostHead:getApp().getHostHead(),
             sysconfigitem:{},

         }
        },
        onShow: function() {
            let pages = getCurrentPages();
            let currentPage = pages[pages.length - 1];
            this.id = currentPage.options.id;
            this.cfgid=currentPage.options.cfgid;
            this.info();
        },
        methods: {
            async info() {
                let res = await drapper.myRequest({
                    url: "/admin/sysconfigitem/load",
                    data: {
                        id:this.id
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
                this.sysconfigitem = res.data;
            },

            async getSysconfig() {
                let res = await drapper.myRequest({
                    url: "/admin/sysconfig/load",
                    data: {
                        id:cfgid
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