<template>
    <view>

        <view class="article-plus-wrap">
            <view class="title">发布点评</view>
            <view class="body">
           <textarea style="border: 1px solid red"  v-model="dcontent" placeholder="发布你的点评" >
           </textarea>
                <text  class="node-text">评论15个以上，有可能进入精选</text>
                <uni-file-picker
                        fileMediatype="image"
                        limit="10"
                        title="图区"
                        mode="grid"
                        @select="select"
                        @delete="deleteimg"
                />
                <view>
                    <button @click="submitHandler" class="c-btn">发布评论</button>
                </view>

            </view>
        </view>
    </view>
</template>

<script>
    import drapper from "../../util/drapper";
    import {HuiyuanPageBase} from "../../util/pagebase";

    export default {
        name: "commentadd",
        data(){
            return {
                type:"xinxi",
                accountInfo:{},
                dcontent:"",
                files:[],
                successFiles:[],
                belongid:0,
                forwardurl:"/e/xinxiinfo"
            }
        },
        onLoad(options){
            this.belongid=options.id;
            this.type=options.type;
            this.forwardurl=options.forwardurl;
        },
        methods:{

            async submitHandler(){

                let filter = new HuiyuanPageBase({ page: this });
                let hasLogin = filter.hasLogin();
                if (!hasLogin) {
                    uni.navigateTo({ url: "/pages/e/login" });
                    return;
                }
                if (this.dcontent == null || this.dcontent == "") {
                    uni.showToast({
                        title: '请填写评论信息',
                        icon: "none",
                        mask: true
                    });
                    return;
                }
                await this.upload(this.files);
                let pics = "";
                console.log("this.successFiles=",this.successFiles);
                console.log("this.successFiles.length=",this.successFiles.length);

                if (this.successFiles != null) {
                    console.log("执行编制");
                    pics = this.successFiles.join("$;");
                }
                console.log("pics=" + pics);
                filter.checkLogin();
                let res = await drapper.myRequest({
                    url: "/admin/comment/save",
                    data: {
                        dcontent: this.dcontent,
                        pics: pics,
                        type: this.type,
                        belongid: this.belongid,
                        commentor: this.accountInfo.accountname
                    },
                    method: 'POST'
                });
                console.log(res.data);
                let forwardurl = "/pages/e/xinxiinfo?id=" + this.belongid;
                if (this.forwardurl != null)
                    forwardurl = this.forwardurl + "?id=" + this.belongid;
                console.log("forwardurl=" + forwardurl);
                res = await uni.showToast({ title: '评论成功' });
                uni.redirectTo({
                    url: forwardurl
                });
            },
            async select(e) {
                console.log('选择文件：', e);
                const tempFilePaths = e.tempFilePaths;
                this.files = e.tempFilePaths;
            },
            async upload(files){
                let hostHead = getApp().getHostHead();
                let url = hostHead + "/admin/upload";
                let res=await uni.uploadFile({
                    url,
                    filePath: files[0],
                    name: 'file'
                });

                if(res[1] ==null)
                    return ;
                res = res[1].data;
                console.log("res=",res);
                res = JSON.parse(res);
                if (res != null && res.stateCode < 0) {
                    uni.showToast({title: res.des, icon: 'none'});
                    return;
                }
                if (res!=null&& res.data!= null) {
                    this.successFiles.push(res.data[0].relativeUrl);
                }
            },
            async deleteimg(e){
                console.log('删除文件：', e);
                const tempFilePaths = e.tempFilePaths;
                this.files = e.tempFilePaths;
            }
        }
    }
</script>

<style scoped>

</style>