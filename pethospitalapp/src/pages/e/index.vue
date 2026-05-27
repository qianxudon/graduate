<template>
	<view >
    <view class="focus-wrap">
      <swiper indicator-dots  autoplay circular>
        <swiper-item v-for="(item,index) in listFocus" :key="item.id">
          <navigator  :url="item.href">
            <image :src="hostHead+item.tupian"></image>
          </navigator>
        </swiper-item>
      </swiper>

    </view>


    <!-- 页面信息 -->
      <view class="page-bottom">
         <view  v-for="lanmu in pageContent" :key="lanmu.id" >

      <view v-if="lanmu.type==1" class="classic-list">
        <view class="title">
          <view class="text">{{lanmu.name}}</view>
          <!-- 栏目信息 -->
          <navigator :url="'/pages/e/lanmuinfo?lmid='+lanmu.id"
                     class="more"
          >查看更多>>
          </navigator>

        </view>
        <view class="img-body">
          <view
              v-for="item in lanmu.content"
              :key="item.id"
              class="item"
          >
            <navigator v-if="lanmu.type==1" :url="'/pages/e/xinxiinfo?id='+item.id+'&type='+lanmu.type">
              <image class="image" :src="item.imgarr[0]"></image>
              <view class="name">
                {{item.name}}
              </view>
            </navigator>
          </view>
        </view>
      </view>
      <view v-if="lanmu.type==2" class="classic-list">
        <view class="title">
          <view class="text">{{lanmu.name}}</view>
          <!-- 栏目信息 -->

        </view>
        <view class="img-body">
          <view v-for="item in lanmu.content" :key="item.id"  class="item">

            <navigator  :url="'/pages/e/shangpininfo?id='+item.id">

              <image class="image" :src="item.imgarr[0]"></image>
              <view class="name">
                {{item.name}}
              </view>
              <view class="price">
                <view class="price-item">¥{{item.price}}</view>
              </view>

            </navigator>

          </view>
        </view>
      </view>

      <view v-if="lanmu.type==3" class="classic-list">
        <view class="title">
          <view class="text">{{lanmu.name}}</view>
          <!-- 栏目信息 -->

        </view>
        <view class="img-body">
          <view v-for="item in lanmu.content" :key="item.id"  class="item" >
            <navigator  :url="'/pages/e/videoinfo?id='+item.id">
              <image class="image" :src="item.imgarr[0]"></image>
              <view class="name">
                {{item.title}}
              </view>
            </navigator>
          </view>
        </view>
      </view>

    </view>
      </view>
	</view>
</template>

<script>
	import drapper from '../../util/drapper'
    import EvanIcons from "../../components/evan-icons/evan-icons";

  export default {
    components: {EvanIcons},
    data() {
			return {
                listFocus: [],
                hostHead:getApp().getHostHead(),
                pageContent:[],
                current: 0
			}
		},
		onLoad() {

		},
    onShow(){
		  console.log("app=",getApp().globalData.hostHead);
		  this.getFocus();
		  this.getPageContent();
    },
		methods: {

      async getFocus() {
       let res=await  drapper.myRequest({
          url: "/admin/jiaodiantu/list",
         data:{ispaged:"-1"},
         "method":'POST'
        });
       console.log("res=",res);
        this.listFocus = res.data;
        console.log("listFocus",this.listFocus);
      },
      async getPageContent() {
        let res = await drapper.myRequest({
          url: "/admin/pagesetting/content/1",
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
        let hostHead = getApp().globalData.hostHead;
        let listLanmuContent = res.data.listLanmuContent;
        listLanmuContent.forEach(c => {
          c.content.forEach(item => {
            if (item.tupian != null && item.tupian != "")
              item.imgarr = item.tupian.split("$;");

            if (item.imgarr != null) {
              for (let i = 0; i < item.imgarr.length; i++) {
                item.imgarr[i] = hostHead + item.imgarr[i];
              }
            }
          });
        });
        console.log(listLanmuContent);
        this.pageContent=listLanmuContent;


      }
		}
	}
</script>

<style>
  page{
    height: 100%;
    background: #f7f4f4;
  }
.page-bottom{
   margin-bottom:50px;
}
.focus-wrap {
  width: 100%;
  position: relative;
}

.focus-wrap swiper {
  width: 100%;
  height: 500rpx;
}

.focus-wrap swiper navigator {
  width: 100%;
  height: 100%;
}

.focus-wrap swiper image {
  width: 100%;
  height: 100%;
}


.image {
  width: 50rpx;
  height: 50rpx;
}

.text {
  font-size: 26rpx;
  margin-top: 10rpx;
}

.grid-item-box {
  flex: 1;
  position: relative;
  /* #ifndef APP-NVUE */
  display: flex;
  /* #endif */
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 15px 0;
}

</style>
