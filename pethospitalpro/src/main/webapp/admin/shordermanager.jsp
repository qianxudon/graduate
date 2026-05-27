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
                    <span v-if="order.state==1">待付款</span>
                    <span v-if="order.state==2">已完成</span>

                </div>
                <div class="it">



                </div>
            </div>

            <div v-for="od in order.orderDetail" :key="od.id" class="bd clearfix">
                <div class="img-area fn-left">
                    <img :src="hostHead+od.images[0]"/>
                </div>
                <div class="des-area fn-left">
                    <div>{{od.spname}}</div>
                    <div>{{od.price}}X{{od.count}}</div>
                    <div>{{od.shaccount}}{{od.shname}}</div>
                    状态:<span v-if="od.state==1">待付款</span>
                    <span v-if="od.state==1">已完成</span>

                </div>

                <div class="des-area fright">

                    <a :href="hostHead+'/admin/shorderdetails.jsp?id='+order.id"  class="action-btn">病历详情</a>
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
    <el-pagination
            @size-change="pagesizeChange"
            @current-change="pageindexChange"
            :current-page="pageindex"
            :page-sizes="[pagesize]"
            :page-size="pagesize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total">
    </el-pagination>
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
                total:10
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
                let url="admin/shorder/list";
                let param={
                    currentpageindex:this.pageindex,
                    pagesize:this.pagesize,
                    ddno:this.ddno
                };
                console.log("this.pageindex="+this.pageindex);
                let {data:res}=await this.$http.post(url,param);
                if(res!=null){
                    let pageInfo=res.data;
                    this.total=pageInfo.total;
                    if(pageInfo.list!=null){
                        pageInfo.list.forEach(c=>{
                            c.rowSelected=false;
                        });
                    }
                    this.listOrder=pageInfo.list;
                    console.log("数据",this.listOrder);
                }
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

                let ids=this.listOrder.filter(c=>c.rowSelected).map(c=>c.id);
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


