<template>
    <view>
        <view class="comment-wrap">
            <view class="title">
                <view>网友点评（{{listComment.length}}）</view>
                <view class="more">></view>
            </view>
            <view class="body">
                <view v-for="(item,index) in listComment"  class="item">
                    <image class="avatar" :src="item.touxiang"></image>
                    <view class="c-content">
                        <view class="u-name">
                            ({{item.name}})
                            <view v-if="accountInfo.accountname==item.commentor" @click="deleteComment(item.id)"  class="delete">删除</view>
                        </view>
                        <view class="c-time">{{item.commenttime}}</view>
                        <view class="text">
                            {{item.dcontent}}
                        </view>
                        <scroll-view v-for="pic in item.picarr"  :key="pic" class="c-img-group">
                            <image class="image"  @click="previewClick(item.picarr,pic)" :src="pic"></image>
                        </scroll-view>
                    </view>
                </view>
            </view>
        </view>

        <navigator :url="'/pages/e/commentadd?id='+targetid+'&type='+type+'&forwardurl='+forwardurl" class="publish-article">
            <image mode="widthFix"  class="image" src="/static/images/publish.png"></image>
        </navigator>


    </view>
</template>

<script>
    import drapper from "../../util/drapper";
    import {HuiyuanPageBase} from "../../util/pagebase";

    export default {
        name: "comment",
        data(){
            return  {
                listComment: [],
                accountInfo: {}
            }
        },
        methods:{
            async init () {
                let res = await drapper.myRequest({
                    url: "/admin/comment/list",
                    data: {
                        type: this.type,
                        belongid: this.targetid
                    },
                    method: 'POST'
                });
                console.log(res);
                if (res.stateCode < 0) {
                    uni.showToast({
                        title: res.des,
                        icon: "none",
                        mask: true
                    });
                    return;
                }
                if (res.data!=null) {
                    let hostHead = getApp().getHostHead();
                    res.data.forEach(v => {
                        if (v.pics != null) {
                            v.picarr = v.pics.split("$;");
                            v.picarr = v.picarr.map(c => hostHead + c);
                        }
                        if (v.touxiang != null) {
                            if (!(v.touxiang.startsWith("http://") || v.touxiang.startsWith("https://")))
                                v.touxiang = hostHead + v.touxiang;
                        }
                    });
                    this.listComment = res.data;
                }
            }, //end init
            async deleteComment (id) {
                //评论编号

                let res = await uni.showModal({
                    title: "系统提示",
                    content: "确定要删除"
                });
                if (res!=null&&!res[1].confirm) {
                    return;
                }
                res = await drapper.myRequest({
                    url: "/admin/comment/delete",
                    data: {
                        id: id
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
                this.init();

            },
            previewClick (urls,cur) {

                uni.previewImage({
                    current: cur,
                    urls: urls
                })
            },


        },
        props:{
            type: {
                type: String,
                value: 1
            },
            targetid: {
                type: String,
                value: 1
            },
            forwardurl: {
                type: String,
                value: ""
            }
        },
        async created(){
            console.log("执行加载评论");
            this.accountInfo = new HuiyuanPageBase({ page: this }).getAccountInfo();
            this.init();
        },
        watch:{
            targetid(newval){
                console.log("执行获取评论");
                this.init();
            }
        }


    }
</script>

<style lang="scss" scoped>


    .comment-wrap{
        background-color: #fff;
        margin: 22rpx 0rpx;
    }
    .comment-wrap>.title{
        height: 80rpx;
        line-height: 80rpx;
        font-size: 30rpx;
        border-bottom: 2rpx solid #eee;
        padding: 0 30rpx;
        box-sizing: border-box;
        position: relative;
    }
    .comment-wrap>.title .more{
        position: absolute;
        right:22rpx;
        top:0rpx;
        font-size:36rpx;
    }
    .comment-wrap >.body{

    }
    .comment-wrap >.body .item{
        width: 100%;
        margin-top: 30rpx;
        padding: 42rpx 30rpx;
        box-sizing: border-box;
        display: flex;
        justify-content: flex-start;
    }
    .comment-wrap >.body .item .avatar{
        width: 130rpx;
        border-radius: 50%;
        height:130rpx;
    }
    .comment-wrap>.body .item .c-content{
        width: 600rpx;
        flex:3;
        margin-left: 30rpx;
        padding-bottom: 20rpx;
        border-bottom: 2rpx solid #eee;

    }
    .comment-wrap>.body .item .c-content .u-name{
        font-size: 24rpx;
        line-height: 44rpx;
    }
    .comment-wrap>.body .item .c-content .c-time{
        font-size: 24rpx;
        line-height: 44rpx;
    }
    .comment-wrap>.body .item .c-content .text{
        font-size: 24rpx;
        line-height: 44rpx;
    }

    .c-content .c-img-group{
        white-space: nowrap;
        height: 190rpx;
        width: 100%;
    }
    .c-content .c-img-group .image{
        width: 250rpx;
        margin-top: 20rpx;
        border-radius: 8rpx;
        margin-right: 12rpx;
        height: 167rpx;
    }
    .publish-article{
        width: 66rpx;
        height: 66rpx;
        right: 60rpx;
        bottom: 120rpx;
        padding: 16rpx;
        position: fixed;
        background: #ddd;
        border-radius: 50%;
    }
    .publish-article .image{

        width: 100%;
        height: 100%;
        background: #ddd;

    }

    .article-plus-wrap{
        background-color: #fff;
        padding:22rpx 12rpx;
    }
    .article-plus-wrap >.title{

        height: 80rpx;
        line-height: 80rpx;
        font-size: 30rpx;
        border-bottom: 2rpx solid #eee;
        padding: 0 30rpx;
        box-sizing: border-box;

    }
    .article-plus-wrap >.body{
        padding: 30rpx;
        box-sizing: border-box;
        font-size: 26rpx;
    }
    .article-plus-wrap>.body textarea{
        line-height: 44rpx;
        width: 100%;
    }
    .node-text{
        font-size: 20rpx;
        color: #ccc;
        text-align: right;
        display: block;
    }
    .submit-btn{
        margin-top: 120rpx;
        background: var(--bkColor);
        color: #fff;
        font-size: 26rpx;
    }
    .delete{
        width:144rpx;
        padding:12rpx 20rpx;
        background:$themeColor;
        color: #fff;
        font-size: 26rpx;
        border-radius:2px ;
    }
</style>