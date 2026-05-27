<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>

<%@ include file="law.jsp" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>

    <title>挂号管理</title>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/bootstrap.css" rel="stylesheet" type="text/css"/>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/font-awesome.css" rel="stylesheet"
          type="text/css"/>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vue.js"></script>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vue-resource-1.3.4.js"></script>
    <link href="${pageContext.request.contextPath}/webui/vue/elementui/theme-chalk/index.css" rel="stylesheet"/>
    <script src="${pageContext.request.contextPath}/webui/vue/elementui/index.js"></script>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vueutil.js"></script>
    <link href="${pageContext.request.contextPath}/admin/css/web2table.css" rel="stylesheet" type="text/css"/>

</head>


<body>
<div id="app">

    <div class="search-title">
        <h2>挂号管理</h2>
        <div class="description">

        </div>
    </div>

    <!-- 搜索控件开始 -->
    <div class="search-options">


        <table cellspacing="0" width="100%">
            <tbody>

            <tr>
                <td>

                    状态:<div style="display: inline-block;width: 180px">
                    <el-select v-model="state">
                        <el-option label="全部" :value="-1"></el-option>
                        <el-option label="等待付款" :value="1"></el-option>
                        <el-option label="等待就诊" :value="2"></el-option>
                        <el-option label="已关闭" :value="8"></el-option>
                    </el-select>

                </div>
                    病历号: <div style="display: inline-block;width:180px;"><el-input type="text" v-model="ddno"></el-input></div>


                    <el-button type="success" icon="el-icon-search" @click="search">搜索</el-button>
                </td>
            </tr>
            </tbody>
        </table>


    </div>
    <!-- 搜索控件结束 -->

    <div class="clear">
    </div>



    <table id="guahao" width="100%" border="0" cellspacing="0" cellpadding="0" class="ui-record-table">
        <thead>
        <tr>


            <th><b>病历号</b></th>


            <th><b>宠物医生</b></th>


            <th><b>宠物科室</b></th>


            <th><b>预约时间</b></th>


            <th><b>状态</b></th>


            <th><b>费用(元)</b></th>


            <th><b>下单时间</b></th>


            <th><b>宠物主人</b></th>


            <th>
                操作
            </th>

        </tr>

        </thead>
        <tbody>


        <tr v-for="(guahao,index) in  listGuahao" :key="guahao.id">



            <td>
                {{guahao.ddno}}
            </td>


            <td>
                {{guahao.doctorname}}--{{guahao.gno}}
            </td>


            <td>
                {{guahao.ksname}}
            </td>


            <td>
                {{guahao.yydate}}
            </td>


            <td>
                <span v-if="guahao.state==1">待付款</span>
                <span v-if="guahao.state==2">待就诊</span>
                <span v-if="guahao.state==3">已就诊</span>
                <span v-if="guahao.state==8">已取消</span>

            </td>


            <td>
                {{guahao.fee}}¥
            </td>


            <td>
                {{guahao.createtime}}
            </td>


            <td>
                {{guahao.hyname}}--{{guahao.hyaccount}}
            </td>


            <td>

                <el-dropdown>
                    <el-button type="primary">
                        操作<i class="el-icon-arrow-down el-icon--right"></i>
                    </el-button>
                    <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item v-if="guahao.state==1" @click.native="cancelHandler(guahao)"><i class="el-icon-close"></i>取消</el-dropdown-item>

                        <el-dropdown-item @click.native="showInfodlg(guahao)"><i
                                class="el-icon-info"></i>详细</el-dropdown-item>

                    </el-dropdown-menu>
                </el-dropdown>

            </td>
        </tr>

        <tr v-if="listGuahao.length==0">
            <td colspan="10">
                没有相关挂号信息
            </td>
        </tr>


        </tbody>
    </table>
    <el-pagination
            @size-change="pagesizeChange"
            @current-change="pageindexChange"
            :current-page="pageindex"
            :page-sizes="[pagesize]"
            :page-size="pagesize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total">
    </el-pagination>
    <div class="clear"></div>

    <el-dialog title="挂号付款" :visible.sync="paydlg">

        <table class="smart-table" border="1" cellspacing="1" width="100%">


            <tr>
                <td class="tlabel" width="20%" align="right">病历号:</td>
                <td width="*">
                    {{guahao.ddno}}
                </td>
            </tr>


            <tr>
                <td class="tlabel" align="right">宠物医生:</td>
                <td width="*">
                    {{guahao.doctorname}}
                </td>
            </tr>


            <tr>
                <td class="tlabel" align="right">宠物科室:</td>
                <td width="*">
                    {{guahao.ksname}}
                </td>
            </tr>


            <tr>
                <td class="tlabel" align="right">预约时间:</td>
                <td>
                    {{guahao.yydate}}
                </td>
            </tr>


            <tr>
                <td class="tlabel"  align="right">状态:</td>
                <td width="*">
                    <span v-if="guahao.state==1">等待付款</span>
                    <span v-if="guahao.state==2">待就诊</span>
                    <span v-if="guahao.state==3">已就诊</span>
                    <span v-if="guahao.state==8">已取消</span>

                </td>
            </tr>


            <tr>
                <td class="tlabel"  align="right">费用(元):</td>
                <td width="*">
                    {{guahao.fee}}¥
                </td>
            </tr>


            <tr>
                <td class="tlabel" align="right">下单时间:</td>
                <td>
                    {{guahao.createtime}}
                </td>
            </tr>




            <tr>
                <td class="tlabel"  align="right">宠物主人:</td>
                <td width="*">
                    {{guahao.hyname}}--{{guahao.hyaccount}}
                </td>
            </tr>


            <tr>
                <td  align="right">支付密码:</td>
                <td colspan="3">
                    <div style="width:180px;display: inline-block; ">
                        <el-input type="password" v-model="paypwd"/>
                    </div>
                </td>
            </tr>


        </table>

        <div slot="footer" >
            <el-button type="primary" @click="payHandler">确 定</el-button>
            <el-button  @click="paydlg=false">取消</el-button>
        </div>


    </el-dialog>

    <el-dialog title="病历详情" :visible.sync="infodlg">

        <table class="smart-table" border="1" cellspacing="1" width="100%">


            <tr>
                <td class="tlabel" width="20%" align="right">病历号:</td>
                <td width="*">
                    {{guahao.ddno}}
                </td>
            </tr>


            <tr>
                <td class="tlabel" align="right">宠物医生:</td>
                <td width="*">
                    {{guahao.doctorname}}
                </td>
            </tr>


            <tr>
                <td class="tlabel" align="right">宠物科室:</td>
                <td width="*">
                    {{guahao.ksname}}
                </td>
            </tr>


            <tr>
                <td class="tlabel" align="right">预约时间:</td>
                <td>
                    {{guahao.yydate}}
                </td>
            </tr>


            <tr>
                <td class="tlabel"  align="right">状态:</td>
                <td width="*">
                    <span v-if="guahao.state==1">等待付款</span>
                    <span v-if="guahao.state==2">待就诊</span>
                    <span v-if="guahao.state==3">已就诊</span>
                    <span v-if="guahao.state==8">已取消</span>

                </td>
            </tr>


            <tr>
                <td class="tlabel"  align="right">费用(元):</td>
                <td width="*">
                    {{guahao.fee}}¥
                </td>
            </tr>


            <tr>
                <td class="tlabel" align="right">下单时间:</td>
                <td>
                    {{guahao.createtime}}
                </td>
            </tr>




            <tr>
                <td class="tlabel"  align="right">宠物主人:</td>
                <td width="*">
                    {{guahao.hyname}}--{{guahao.hyaccount}}
                </td>
            </tr>


            <tr>
                <td class="tlabel"  align="right">说明:</td>
                <td width="*">
                    {{guahao.des}}
                </td>
            </tr>


        </table>



    </el-dialog>
</div>
</body>
</html>


<script type="text/javascript">

    Vue.http.options.root = '${pageContext.request.contextPath}';
    Vue.http.options.emulateJSON = true;
    Vue.http.options.xhr = {withCredentials: true};


    let vm = new Vue({

        el: "#app",
        data() {
            return {


                "ddno": "",
                "state":-1,
                hostHead: "${pageContext.request.contextPath}",
                selectedAll: false,
                listGuahao: [],
                guahao:{},
                pageindex: 1, //初始页
                pagesize: 10,
                total: 10,
                infodlg:false,
                paydlg:false,
                paypwd:""
            }

        },
        methods: {
            pagesizeChange: function (pagesize) {
                this.pagesize = pagesize;
            },
            pageindexChange: function (pageindex) {
                this.pageindex = pageindex;
                console.log(this.pageindex);
                this.search();
            },
            async search() {
                let url = "admin/guahao/list";
                let param = {
                    currentpageindex: this.pageindex,
                    pagesize: this.pagesize,
                    "ddno": this.ddno,
                };
                if (this.state!=-1)
                    param.state=this.state;
                let util = new VueUtil(this);
                console.log("this.pageindex=" + this.pageindex);
                let res = await util.http.post(url, param);
                if (res.data != null) {
                    let pageInfo = res.data.data;
                    this.total = pageInfo.total;
                    this.listGuahao = pageInfo.list;
                    console.log(pageInfo);
                }
            },
            async deleteRec() {
                let url = "admin/guahao/delete";
                let util = new VueUtil(this);
                let hasChecked = this.listGuahao.some(c => {
                    return c.rowSelected == true;
                });
                if (!hasChecked) {
                    util.alert('请选择需要删除的记录', '系统提示', {
                        confirmButtonText: '确定'
                    });
                    return;
                }

                let ids = this.listGuahao.filter(c => c.rowSelected).map(c => c.id);
                let res = util.confirm('是否要删除数据?', '系统提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                }).then(() => {
                    util.http.post(url, {ids}, {emulateJSON: false}).then(res => {
                        if (res.data != null && res.data.stateCode > 0) {
                            this.search();
                        }
                    });
                }).catch(() => {
                });
            },
            showInfodlg(guahao){

                this.guahao=guahao;
                this.infodlg=true;
            },
            showPaydlg(guahao){
                this.guahao=guahao;
                this.paydlg=true;
            },
            selectedAllHandler() {
                console.log(this.selectedAll);
                if (this.listGuahao != null) {
                    this.listGuahao.forEach(c => {
                        c.rowSelected = !this.selectedAll;
                    });
                }
            },
            cancelHandler(guahao){
                if (guahao==null)
                    return;
                let util = new VueUtil(this);
                let res = util.confirm('是否要关闭病历?', '系统提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                }).then(() => {
                    util.http.post("admin/guahao/cancel", {id:guahao.id}, {emulateJSON: false}).then(res => {
                        if (res.data != null && res.data.stateCode > 0) {
                            this.search();
                        }
                    });
                }).catch(() => {
                });
            },
            async payHandler(){
                let util = new VueUtil(this);

                let {data:res} = await util.http.post("admin/guahao/payment", {
                    id:this.guahao.id,
                    paypwd:this.paypwd
                });
                if (res!=null&&res.stateCode<0){
                    this.$message.error(res.des);
                    return ;
                }
                this.paydlg=false;
                this.$message.success("支付成功");
                this.search();
            }
        },
        created() {
            this.search();
        }
    });

</script>
