<template>
    <view>
        <view class="img-wrap">

            <swiper
                    indicator-dots	="true"
                    indicator-active-color="red"

                    autoplay="true"
                    circular="true">
                <swiper-item v-for="item in xinxi.images" :key="item">

                    <image class="image" :src="hostHead+item"></image>

                </swiper-item>
            </swiper>

        </view>
        <view class="article-d">
            <view class="title">
                {{xinxi.title}}
            </view>
            <view class="abstract">
                <view class="label">发布时间</view>
                <view class="text">{{xinxi.pubtime}}</view>
                <view class="label space">浏览次数</view>
                <view class="text">{{xinxi.clickcount}}次</view>

            </view>

            <view class="body">
                <u-parse :content="xinxi.dcontent"></u-parse>
            </view>
        </view>

        <comment :targetid="id" forwardurl="/pages/e/xinxiinfo" type="xinxi"></comment>

        <view class="cyclopedia">
            <view class="title">相关问题</view>
            <view class="body">
                <view v-for="(item,index) in listRelated" :key="item.id" class="item">
                    <view class="text">
                        <navigator :url="'/pages/e/xinxiinfo?type=1&id='+item.id">{{index+1}} {{item.title}}</navigator>
                    </view>
                </view>

            </view>
        </view>



        <view class="page2-tab-bar"></view>
        <view class="tab-bar">
            <view class="title">
                <navigator open-type="switchTab" url="/pages/e/index">首页</navigator>
            </view>
        </view>
    </view>
</template>

<script>

    import drapper from '../../util/drapper'
    import uParse from '../../components/u-parse/u-parse'
    import mytab from "../../components/mytabs/mytab";
    import mytabs from "../../components/mytabs/mytabs";
    import {HuiyuanPageBase} from "../../util/pagebase";

    export default {
        name: "xinxiinfo",
        components: {uParse },
        data(){
            return{
              id:0,
              xinxi:{},
                listRelated:[],
              hostHead:getApp().getHostHead()
            }
        },
        methods:{

            async getInfo(id) {

                let filter = new HuiyuanPageBase({ page: this });
                let hasLogin = filter.hasLogin();

                let res = await drapper.myRequest({
                    url: "/admin/xinxi/info",
                    data: {
                        id,
                        login:hasLogin?1:0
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
                this.xinxi=res.data;


            },
            async getRelated(type, id) {
                let res = await drapper.myRequest({
                    url: "/admin/xinxi/related",
                    data: {
                        type: type,
                        id: id
                    },
                    method: 'GET'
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
                this.listRelated=res.data;


            },

        },
        onLoad(options){

        },
        onShow: function() {
            console.log("页面显示");
            let pages = getCurrentPages();
            let currentPage = pages[pages.length - 1];
            this.id = currentPage.options.id;
            let type = 1;
            this.getInfo(this.id);
            this.getRelated(type, this.id);
        },

        created() {
            console.log("create..");

        }
    }
</script>

<style scoped>

</style>