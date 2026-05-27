<template>
    <view>
        <view class="page-hd">
            我的空间
        </view>

        <view class="myspace-hd">
            <view class="login-wrap">
                <view class="p1">
                    <view class="avatar-wrap">
                        <navigator url="/pages/e/huiyuan/modifyphoto"  open-type="navigate">
                            <image
                                    class="image"
                                    :src="hostHead+accountInfo.touxiang"
                                    mode='widthFix'></image>
                        </navigator>
                    </view>
                    <view class="other-wrap">
                        <view>{{accountInfo.accountname}}</view>
                        <view>{{accountInfo.name}}</view>
                    </view>
                </view>
                <view class="p2">

                    <view class="chatat" @tap="openLwdlg"> <evan-icons  type="comment" color="#101212"></evan-icons><text style="margin-left:12px;">聊他</text></view>


                </view>

            </view>

        </view>


        <view    class="classic-list">
            <view class="title">我的动态</view>
            <view v-if="listDynamic.length>0" class="img-body">
                <view v-for="dynamic in listDynamic" :key="dynamic.id" class="item">
                    <navigator :url="'/pages/e/dynamicinfo?id='+dynamic.id">
                        <image class="image" :src="hostHead+dynamic.tupian"></image>
                        <view class="name">
                            {{dynamic.title}}
                        </view>
                    </navigator>
                </view>
            </view>

            <view v-else class="no-record">
                <image class="image" src="/static/images/empty_order.png" />
                <view class="text">咱无相关动态</view>
            </view>
        </view>



        <uni-popup ref="lwdlg" background-color="#fff" >

            <view class="lwdlg">


                <uni-forms-item label="咨询" required name="dcontent">
                    <uni-easyinput type="textarea"  v-model="leaveword.dcontent" placeholder="请输入咨询问题"/>
                </uni-forms-item>
                <view class="footer">
                    <button @tap="lwHandler"  class="c-btn">提交</button>
                </view>
            </view>

        </uni-popup>

        <view class="page2-tab-bar"></view>
        <view class="tab-bar">
            <view class="title">
                <navigator open-type="switchTab"  url="/pages/e/dynamiclist">社区</navigator>
            </view>
        </view>
    </view>
</template>

<script>
    import drapper from "../../util/drapper";
    import {HuiyuanPageBase} from "../../util/pagebase";
    export default {
        name: "list",
        data(){
            return {
                listDynamic:[],
                id:1,
                accountInfo:{},
                leaveword:{
                    dcontent:"",
                    targetid:""
                },
                hostHead:getApp().getHostHead()
            }
        },
        methods:{
            async list () {

                let data={
                    ispaged:"-1"
                };
                if(this.id!=0)
                    data.hyid=this.id;
                let res = await drapper.myRequest({
                    url: "/admin/dynamic/list",
                    data,
                    method: 'POST'
                });
                console.log(res.data);
                if (res.stateCode < 0) {
                    uni.showToast({
                        title: res.des,
                        icon: "none",
                        mask: true
                    });
                    return;
                }
                this.listDynamic = res.data;

            },

            async info () {

                let res = await drapper.myRequest({
                    url: "/admin/huiyuan/info",
                    data:{id:this.id},
                    method: 'POST'
                });
                console.log(res.data);
                if (res.stateCode < 0) {
                    uni.showToast({
                        title: res.des,
                        icon: "none",
                        mask: true
                    });
                    return;
                }
                this.accountInfo = res.data;

            },

            async openLwdlg(){

                let filter = new HuiyuanPageBase({ page: this });
                let hasLogin = filter.hasLogin();
                if (!hasLogin) {
                    uni.navigateTo({ url: "/pages/e/login" });
                    return;
                }
                console.log("1234");
                this.leaveword.targetid=this.accountInfo.id;
                this.$refs.lwdlg.open('bottom');
            },
            async lwHandler(e){
                let filter = new HuiyuanPageBase({ page: this });
                let hasLogin = filter.hasLogin();
                if (!hasLogin) {
                    uni.navigateTo({ url: "/pages/e/login" });
                    return;
                }
                filter.checkLogin();

                console.log("this.leaveword.dcontent="+this.leaveword.dcontent);
                if (this.leaveword.dcontent==""){
                    uni.showToast({title:'请填写内容'});
                    return ;
                }

                let url="/admin/leaveword/save";
                let data=this.leaveword;
                data.hyid=this.accountInfo.id;

                if(data.hyid==data.targetid){
                    uni.showToast({title: "不能给自己留言"});
                    return;
                }
                let res = await drapper.myRequest({
                    url,
                    data,
                    method: 'POST'
                });
                if (res!=null&&res.stateCode<0) {
                    uni.showToast({title: res.des});
                    return ;
                }

                this.$refs.lwdlg.close();
                uni.showToast({title: "成功"});

            }

        },

        onShow: function() {
            let pages = getCurrentPages();
            let currentPage = pages[pages.length - 1];
            this.id = currentPage.options.id;
            this.info();
            this.list();
        },

    }
</script>

<style scoped>

    .myspace-hd{
        height:120px;
        display: flex;
        width: 100%;
        justify-content: center;
        align-items: center;
    }
    .login-wrap {
        background-color: $bkColor;
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
    }

    .p1{
        display: flex;
        width: 100%;
        justify-content: center;
        align-items: center;
    }

    .p2{
        display: flex;
        width: 100%;
        justify-content: center;
        align-items: center;
    }
    .p2 .jifen{
        color: #ff3333;
        font-weight: 600;
    }
    .avatar-wrap {
        width: 148rpx;
        height: 148rpx;
        border: 4rpx rgba(255, 255, 255, 0.8) solid;
        border-radius: 74rpx;
        overflow: hidden;
        margin-left: 36rpx;
        display: inline-block;
    }

    .avatar-wrap .image {
        width: 100%;
    }

    .other-wrap {
        display: inline-block;
        font-size: 24rpx;
        padding-top: 25rpx;
        padding-left: 15rpx;
        vertical-align: top;

    }
    .chatat{
        width: 80px;
        height: 18px;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 7px 20px;
        font-size: 14px;
        font-weight: 600;
        border-radius: 6px;
        margin-left: 11px;
        background:#0A98D5;

    }

</style>