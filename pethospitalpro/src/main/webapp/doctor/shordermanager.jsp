<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>
<%@ include file="law.jsp" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>
    <title>购物病历信息</title>
    <script src="${pageContext.request.contextPath}/webui/jquery/jquery-1.12.4.min.js" type="text/javascript"></script>

    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/bootstrap.css" rel="stylesheet" type="text/css"/>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/font-awesome.css" rel="stylesheet" type="text/css"/>
    <link href="${pageContext.request.contextPath}/admin/css/web2table.css" rel="stylesheet" type="text/css"/>

    <script type='text/javascript' src='${pageContext.request.contextPath}/webui/vue/vue.js'></script>
    <script type='text/javascript' src='${pageContext.request.contextPath}/webui/vue/vue-resource-1.3.4.js'></script>
    <link href="${pageContext.request.contextPath}/webui/vue/elementui/theme-chalk/index.css" rel="stylesheet"/>
    <script src="${pageContext.request.contextPath}/webui/vue/elementui/index.js"></script>


</head>
<body>

<div id="app">
    <div class="search-title">
        <h2>病历管理</h2>
        <div class="description">
        </div>
    </div>
    <div class="search-options">

        <table class="grid" cellspacing="1" width="100%">
            <tbody>
            <tr>
                <td>病历号 <input name="ddno" @keyup.enter="search" v-model="ddno" class="input-txt" type="text"  />

                    <el-button type="danger" icon="el-icon-search" @click="search">
                        搜索
                    </el-button>
                </td>
            </tr>
            </tbody>
        </table>

    </div>
    <!-- 搜索控件结束 -->
    <div class="clear"></div>
    <div class="action-details">
        <el-button-group>
            <el-button @click="selectedAllHandler" type="primary" icon="el-icon-check">选择</el-button>
            <el-button @click="deleteRec" type="danger" icon="el-icon-delete">删除</el-button>
        </el-button-group>


    </div>

    <div class="cst-list">

        <div v-for="order in listOrder" :key="order.id" class="item">

            <div class="title">
                <input   type="checkbox" v-model="order.rowSelected" />{{order.ddno}}
            </div>
            <div class="subtitle">
                <div class="it">{{order.createtime}}</div>
                <div class="it">宠物主人:{{order.puraccount}}({{order.purname}})</div>

                <div class="it">状态:
                    <span v-if="order.type=='guahao' && order.state==1">待付款</span>
                    <span v-if="order.type=='guahao' && order.state==2">待就诊</span>
                    <span v-if="order.type=='guahao' && order.state==3">已就诊</span>
                    <span v-if="order.type!='guahao' && order.state==1">待付款</span>
                    <span v-if="order.type!='guahao' && order.state==2">已完成</span>
                </div>
                <div class="it" v-if="order.totalfee">费用: {{order.totalfee}}¥</div>
            </div>

            <div v-if="order.orderDetail && order.orderDetail.length>0" v-for="od in order.orderDetail" :key="od.id" class="bd clearfix">
                <div class="img-area fn-left" v-if="od.images && od.images.length>0">
                    <img :src="hostHead+od.images[0]"/>
                </div>
                <div class="img-area fn-left" v-else-if="od.tupian">
                    <img :src="hostHead+od.tupian"/>
                </div>
                <div class="des-area fn-left">
                    <div>{{od.spname}}</div>
                    <div>{{od.price}}X{{od.count}}</div>
                </div>
                <div class="des-area fright">
                    <a v-if="order.type=='shorder'" :href="hostHead+'/doctor/shorderdetails.jsp?id='+order.id" class="action-btn">病历详情</a>
                </div>
            </div>

            <div v-if="!order.orderDetail || order.orderDetail.length==0" class="bd clearfix">
                <div class="des-area fn-left">
                    <div v-if="order.remark" v-html="order.remark"></div>
                    <div v-else>挂号预约记录（待就诊登记）</div>
                    <div v-if="order.ksname">科室: {{order.ksname}}</div>
                </div>
                <div class="des-area fright">
                    <a v-if="order.type=='shorder'" :href="hostHead+'/doctor/shorderdetails.jsp?id='+order.id" class="action-btn">病历详情</a>
                    <a v-if="order.type=='guahao' && order.state==2" :href="hostHead+'/doctor/jiuzhen.jsp?id='+order.id" class="action-btn">就诊登记</a>
                    <a v-if="order.type=='guahao' && order.state==3" :href="hostHead+'/doctor/guahaodetails.jsp?id='+order.id" class="action-btn">查看挂号</a>
                </div>
            </div>

        </div>

    </div>

    <div v-if="listOrder!=null&&listOrder.length==0" class="no-data">
        <div class="bd">
            <img class="img" src="${pageContext.request.contextPath}/admin/images/nodata.png"/>
            <div class="text">暂无病历数据</div>
        </div>

    </div>


    <div class="clear"></div>
    <div class="clear" style="margin-top:10px;">共 {{total}} 条病历/就诊记录</div>
</div>
</body>
</html>



<script type="text/javascript">

    Vue.http.options.root = '${pageContext.request.contextPath}';
    Vue.http.options.emulateJSON = true;
    Vue.http.options.xhr = {withCredentials: true};

    let vm=new Vue({

        el:"#app",
        data(){
            return {
                ddno:"",
                hostHead:'${pageContext.request.contextPath}',
                selectedAll:false,
                listOrder:[],
                listUser:[],
                pageindex:1, //初始页
                pagesize:10,
                total:0
            }

        },
        methods:{
            pagesizeChange: function (pagesize) {
                this.pagesize = pagesize;
            },
            pageindexChange: function(pageindex){
                this.pageindex = pageindex;
                console.log(this.pageindex);
                this.search();
            },
            async search(){
                let doctorid='${sessionScope.doctor.id}';
                let ddno=this.ddno;
                let listOrder=[];
                let linkedGuahaoIds={};

                let shParam={
                    doctorid:doctorid,
                    ddno:ddno,
                    ispaged:'-1',
                    currentpageindex:1,
                    pagesize:500
                };
                let {data:shRes}=await this.$http.post("admin/shorder/list",shParam);
                if(shRes!=null && shRes.stateCode>0 && shRes.data!=null){
                    let orders=Array.isArray(shRes.data)?shRes.data:(shRes.data.list||[]);
                    orders.forEach(o=>{
                        o.type='shorder';
                        o.rowSelected=false;
                        if(!o.orderDetail) o.orderDetail=[];
                        if(o.addid>0) linkedGuahaoIds[o.addid]=true;
                        listOrder.push(o);
                    });
                }

                let ghParam={
                    doctorid:doctorid,
                    ddno:ddno,
                    ispaged:'-1',
                    currentpageindex:1,
                    pagesize:500
                };
                let {data:ghRes}=await this.$http.post("admin/guahao/list",ghParam);
                if(ghRes!=null && ghRes.stateCode>0 && ghRes.data!=null){
                    let guahaos=Array.isArray(ghRes.data)?ghRes.data:(ghRes.data.list||[]);
                    guahaos.forEach(g=>{
                        if(g.state==8) return;
                        if(linkedGuahaoIds[g.id]) return;
                        listOrder.push({
                            type:'guahao',
                            id:g.id,
                            ddno:g.ddno,
                            createtime:g.createtime,
                            purname:g.hyname,
                            puraccount:g.hyaccount,
                            state:g.state,
                            remark:(g.jzdes&&g.jzdes.length>0)?g.jzdes:g.des,
                            totalfee:g.fee,
                            orderDetail:[],
                            addid:g.id,
                            doctorname:g.doctorname,
                            ksname:g.ksname,
                            rowSelected:false
                        });
                    });
                }

                listOrder.sort((a,b)=>{
                    let ta=a.createtime||'';
                    let tb=b.createtime||'';
                    return tb.localeCompare(ta);
                });
                this.listOrder=listOrder;
                this.total=listOrder.length;
                console.log("病历数据",this.listOrder);
            },
            async deleteRec(){
                let url="admin/shorder/delete";
                let hasChecked=this.listOrder.some(c=>{
                    return c.rowSelected==true;
                });
                if(!hasChecked){
                    this.$alert('请选择需要删除的记录', '系统提示', {
                        confirmButtonText: '确定'
                    });
                    return;
                }

                let ids=this.listOrder.filter(c=>c.rowSelected && c.type=='shorder').map(c=>c.id);
                if(ids.length==0){
                    this.$alert('只能删除已登记的病历订单，挂号记录请先在挂号管理中处理', '系统提示', {
                        confirmButtonText: '确定'
                    });
                    return;
                }
                console.log("ids",ids);
                let res= this.$confirm('是否要删除病历信息?', '系统提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                }).then(()=>{
                    this.$http.post(url, {ids}).then(res=>{
                        if (res.data != null && res.data.stateCode > 0) {
                            this.search();
                        }
                    });
                }).catch(()=>{});
            },
            selectedAllHandler(){
                console.log(this.selectedAll);
                this.selectedAll=!this.selectedAll;
                if (this.listOrder!=null) {
                    this.listOrder.forEach(c => {
                        c.rowSelected = this.selectedAll;
                    });

                }

            }
        },
        created(){
            this.search();
        }
    });

</script>


