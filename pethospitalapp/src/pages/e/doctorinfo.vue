<template>
    <view>
        <uni-section :title="doctor.name" type="line"></uni-section>

        <view class="img-wrap">
            <image class="image" :src="hostHead+doctor.photo"></image>
        </view>
        <view class="article-d">

            <view class="body">

                <view class="item">
                    <view class="label">工号</view>
                    <view class="text"> {{doctor.gno}}</view>
                </view>

                <view class="item">
                    <view class="label">姓名</view>
                    <view class="text"> {{doctor.name}}</view>
                </view>

                <view class="item">
                    <view class="label">性别</view>
                    <view class="text"> {{doctor.sex}}</view>
                </view>

                <view class="item">
                    <view class="label">电话</view>
                    <view class="text"> {{doctor.mobile}}</view>
                </view>


                <view class="item">
                    <view class="label">宠物科室</view>
                    <view class="text"> {{doctor.ksname}}</view>
                </view>


                <view class="item">
                    <view class="label">职称</view>
                    <view class="text"> {{doctor.zcname}}</view>
                </view>

                <view class="item">
                    <view class="label">入职时间</view>
                    <view class="text"> {{doctor.rzdate}}</view>
                </view>

                <view class="item">
                    <view class="label">民族</view>
                    <view class="text"> {{doctor.minzu}}</view>
                </view>

                <view class="item">
                    <view class="label">籍贯</view>
                    <view class="text"> {{doctor.jiguan}}</view>
                </view>

                <view class="item">
                    <view class="label">学历</view>
                    <view class="text"> {{doctor.xueli}}</view>
                </view>


                <button @click="showGhdlg" class="btn primary">我要预约</button>
                <button @click="showLwdlg" class="btn primary">咨询他</button>


            </view>

        </view>
        <uni-section title="介绍" type="line"></uni-section>

        <view class="dcontent">
            <u-parse :content="doctor.des"></u-parse>
        </view>


        <comment :targetid="id" forwardurl="/pages/e/doctorinfo" type="doctor"></comment>

        <uni-popup ref="ghdlg" background-color="#fff">

            <view class="cdlg">

                <view class="strow">
                    <view class="label">宠物医生</view>
                    <view class="ct">{{doctor.name}}--{{doctor.gno}}</view>
                </view>
                <view class="strow">
                    <view class="label">级别</view>
                    <view class="ct">{{doctor.zcname}}</view>
                </view>
                <view class="strow">
                    <view class="label">费用</view>
                    <view class="ct">{{doctor.ghprice}}¥</view>
                </view>

                <view class="strow">
                    <view class="label">预约时间</view>
                    <view class="ct">

                        <uni-datetime-picker type="datetime" v-model="guahao.yydate"/>
                    </view>
                </view>
              <view class="strow">
                <view class="label">时间段</view>
                <view class="ct">
                  <view class="uni-list">
                    <view v-for="item in listShijianduan"  class="item" >
                      <radio-group @change="sexChange">
                        <label class="uni-list-cell uni-list-cell-pd" >
                          <view>
                            <radio :value="String(item.id)" :checked="String(shijianduanid)===String(item.id)"/>
                          </view>
                          <view>{{item.name}}</view>
                        </label>
                      </radio-group>
                    </view>
                  </view>


                </view>
              </view>
                <uni-forms-item label="说明" required name="dcontent">

                    <uni-easyinput type="textarea" v-model="guahao.des" placeholder="说明" />

                </uni-forms-item>



                <view class="footer">
                    <button @tap="ghHandler" class="c-btn">提交</button>
                </view>
            </view>

        </uni-popup>



        <uni-popup ref="lwdlg" background-color="#fff" >

            <view class="cdlg">


                <uni-forms-item label="咨询" required name="dcontent">
                    <uni-easyinput type="textarea"  v-model="leaveword.dcontent" placeholder="请输入咨询问题"/>
                </uni-forms-item>
                <view class="footer">
                    <button @tap="lwHandler"  class="c-btn">提交</button>
                </view>
            </view>

        </uni-popup>



        <view class="page2-tab-bar">12</view>

        <view class="tab-bar">
            <view class="title">
                <navigator url="/pages/e/index" open-type="switchTab">首页</navigator>
            </view>
        </view>


    </view>
</template>

<script>
    import drapper from "../../util/drapper";
    import {HuiyuanPageBase} from "../../util/pagebase";
    import sysutil from "../../util/sysutil";
    import {VueUtil} from "@/util/vueutil";
    export default {
        name: "doctorinfo",
        data() {
            return {
                id: 1,
				accountInfo:{},
                hostHead: getApp().getHostHead(),
                doctor: {},
                leaveword:{
                    dcontent:"",
                    targetid:""
                },
                guahao: {
                    "doctorid": "",
                    "ksid": "",
                    "yydate": new Date().format("yyyy-MM-dd"),
                    "fee": "",
                    "des": "",
                    "hyid": "",
                },
              shijianduanid:"",
              listShijianduan:[],
            }
        },
        onShow: function () {
            let pages = getCurrentPages();
            let currentPage = pages[pages.length - 1];
            this.id = currentPage.options.id;
            this.load();
            this.getSjd();
        },
        methods: {
          sexChange(evt){
            console.log("sexChange-evt",evt.detail.value);
            this.shijianduanid=evt.detail.value;
            console.log("sexChange-this.shijianduanid", this.shijianduanid);
          },
          async getSjd() {
            let res = await drapper.myRequest({
              url: "/admin/shijianduan/list",
              data: {
                "ispaged":"-1"
              },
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
            this.listShijianduan = res.data;

          },
            async load() {
                let res = await drapper.myRequest({
                    url: "/admin/doctor/info",
                    data: {
                        id: this.id
                    },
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
                this.doctor = res.data;
            },
            async showLwdlg(){
                let filter = new HuiyuanPageBase({ page: this });
                let hasLogin = filter.hasLogin();
                if (!hasLogin) {
                    uni.navigateTo({ url: "/pages/e/login" });
                    return;
                }
                this.leaveword.hyid=this.accountInfo.id;
                this.leaveword.targetid=this.doctor.id;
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

            },
            async showGhdlg(targetid) {
                let filter = new HuiyuanPageBase({page: this});
                let hasLogin = filter.hasLogin();
                if (!hasLogin) {
                    uni.navigateTo({url: "/pages/e/login"});
                    return;
                }
                filter.checkLogin();
				this.guahao.doctorid=this.doctor.id;
				this.guahao.ksid = this.doctor.ksid;
				this.guahao.fee =this.doctor.ghprice;
                this.shijianduanid = "";

                this.$refs.ghdlg.open('bottom');
            },
            async ghHandler() {

                let pageBase = new HuiyuanPageBase({page: this});
                let hasLogin = pageBase.hasLogin();
                if (!hasLogin) {
                    await uni.showModal({
                        title: '系统提示',
                        content: "先登录再进行预约"
                    });
                    uni.navigateTo({url: "/pages/e/login"});
                    return;
                }
                pageBase.checkLogin();
                const account = pageBase.getAccountInfo();
                if (!account || !account.id) {
                    uni.showToast({
                        title: "登录信息失效，请重新登录",
                        icon: "none",
                        mask: true
                    });
                    uni.navigateTo({url: "/pages/e/login"});
                    return;
                }
                if (!this.shijianduanid) {
                    uni.showToast({
                        title: "请选择时间段",
                        icon: "none",
                        mask: true
                    });
                    return;
                }
              let sjd = this.listShijianduan.find(c => String(c.id) === String(this.shijianduanid));
              if (!sjd) {
                  uni.showToast({
                      title: "时间段无效，请重新选择",
                      icon: "none",
                      mask: true
                  });
                  return;
              }
              let yydateStr = this.guahao.yydate;
              if (yydateStr && yydateStr.indexOf(" ") > 0) {
                  yydateStr = yydateStr.split(" ")[0];
              }
              let begtime = yydateStr + " " + sjd.begtime;
              let endtime = yydateStr + " " + sjd.endtime;
              let vueutil=new VueUtil(this);
              let ispasted= vueutil.isPasted(begtime,endtime);
              if (ispasted){
                uni.showToast({
                  title: "选的的时间段已经过去",
                  icon: "none",
                  mask: true
                });
                return ;
              }

                let saveData = {
                    hyid: account.id,
                    doctorid: this.doctor.id,
                    ksid: this.doctor.ksid,
                    sjdid: this.shijianduanid,
                    yydate: yydateStr || this.guahao.yydate,
                    fee: this.doctor.ghprice,
                    des: this.guahao.des || ""
                };
                if (this.doctor.zbid) {
                    saveData.zbid = this.doctor.zbid;
                }
                let res = await drapper.myRequest({
                    url: "/admin/guahao/save",
                    data: saveData,
                    method: 'POST'
                });

                if (!res || res.stateCode < 0) {
                    uni.showToast({
                        title: (res && res.des) ? res.des : "预约失败",
                        icon: "none",
                        mask: true
                    });
                    return;
                }

                this.$refs.ghdlg.close();
                let guahaoId = (res.data && res.data.id) ? res.data.id : "";
                let url = guahaoId ? ('/pages/e/ghres?id=' + guahaoId) : '/pages/e/ghres';
                uni.navigateTo({ url: url });


            },

        }
    }
</script>

<style scoped>

    .cdlg{
        padding:8px 2px 20px 4px;
    }
    .uni-list-cell {
      justify-content: flex-start
    }
    .row-wrap{
      padding:12px 15px;
      border-bottom: 1px solid #74797b14;

    }
    .row-wrap>.title{
      margin: 0;
      font-weight: 400;
      font-size: 14px;
      color: #9E9E9E;
      padding:12rpx;

    }
    .row-wrap >.body{
      margin-top:24rpx;
    }
    .common-radio{
      margin-bottom: 18px;
    }
    .strow{
      padding: 5px;
    }
    .uni-list-cell{
      padding: 5px 3px
    }
</style>
