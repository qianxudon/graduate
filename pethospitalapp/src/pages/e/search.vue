<template>
    <view >

        <uni-search-bar :focus="true" clearButton="auto" @confirm="search" cancelButton="none" v-model="keyinfo" >
        </uni-search-bar>

        <view  v-if="listSearchVo!=null&&listSearchVo.length>0" class="good-wrap page-bottom">
            <view class="body">
                <view v-for="item in listSearchVo" :key="item.id" class="item">
                    <navigator :url="item.href">
                        <image class="image" mode="widthFix" :src="hostHead+item.tupian"></image>
                    </navigator>
                    <view class="name">
                        {{item.name}}
                    </view>
                    <view class="price">
                        <text v-if="item.xtype==2" class="price-item">{{item.price}}</text>
                        <text class="count-item"></text>
                    </view>
                </view>

            </view>
        </view>

        <view v-else class="no-record">
            <image src="/static/images/empty_order.png" class="image"></image>
            <view class="text">暂无相关信息</view>
        </view>

        <view class="tab-bar">
            <view class="title">
                <navigator open-type="switchTab" url="/pages/e/index">首页</navigator>
            </view>
        </view>
    </view>
</template>

<script>
    import drapper from "../../util/drapper";

    export default {
        name: "search",
        data(){
            return{
                keyinfo:'',
                hostHead:getApp().getHostHead(),
                listSearchVo:[]
            }
        },
        methods:{
            async search(c) {
                if (c==null||c=="") {
                    uni.showToast({
                        title: '请输入搜索信息',
                        icon: 'none'
                    })
                    return;
                }
                let res=await  drapper.myRequest({
                    url:"/admin/search",
                    data:{
                      title:c.value
                    },
                    method:'POST'
                });
                if (res!=null&&res.stateCode<0){
                    uni.showToast({title:res.des});
                    return;
                }
                this.listSearchVo=res.data;


            },
        }
    }
</script>

<style scoped>

</style>