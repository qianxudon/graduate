<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>
<%@ page contentType="text/html;charset=UTF-8" %>

<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ include file="law.jsp" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>
    <title>病历详情</title>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/bootstrap.css" rel="stylesheet" type="text/css"/>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/font-awesome.css" rel="stylesheet" type="text/css"/>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/jquery/jquery-1.12.4.min.js"></script>
    <link href="${pageContext.request.contextPath}/admin/css/web2table.css" rel="stylesheet" type="text/css"/>
    <script type='text/javascript' src='${pageContext.request.contextPath}/webui/vue/vue.js'></script>
    <script type='text/javascript' src='${pageContext.request.contextPath}/webui/vue/vue-resource-1.3.4.js'></script>
    <link href="${pageContext.request.contextPath}/webui/vue/elementui/theme-chalk/index.css" rel="stylesheet"/>
    <script src="${pageContext.request.contextPath}/webui/vue/elementui/index.js"></script>

</head>
<body>
<div id="app">
    <div class="search-title">
        <h2>
            病历详情
        </h2>
        <div class="description">
        </div>
    </div>


    <table border="1" class="smart-table">
        <tr>
            <td class="tlabel">病历编号</td>
            <td>{{order.ddno}}</td>
            <td class="tlabel">下单时间:</td>
            <td>
                {{order.createtime}}

            </td>

        </tr>
        <tr>
            <td class="tlabel">病历</td>
            <td colspan="3">{{order.des}}</td>
        </tr>
    </table>
    <table   width="100%" border="0" cellspacing="0" cellpadding="0" class="ui-record-table">


        <thead>

        <tr>
            <th>名称</th>
            <th>价格</th>
            <th>数量</th>
            <th>状态</th>
        </tr>
        </thead>
        <tbody>

        <tr v-for="od in order.orderDetail">
            <td><img width="80" height="80" :src="hostHead+od.tupian"/>
                {{od.spname}}</td>
            <td>{{od.price}}元</td>
            <td>{{od.count}}</td>
            <td>
                <span v-if="od.state==1">待付款</span>

                <span v-if="od.state==4">已完成</span>


            </td>
        </tr>


        </tbody>
    </table>



</div>


</body>
</html>
<script type="text/javascript">

    Vue.http.options.root = '${pageContext.request.contextPath}';
    Vue.http.options.emulateJSON = true;
    Vue.http.options.xhr = {withCredentials: true};

    let vm=new Vue({
        el:"#app",

        data:{
            id:"${param.id}",
            oiid:'${param.oiid}',

            hostHead:'${pageContext.request.contextPath}',
            order:{},
            huiyuan:null
        },
        methods:{

            async getOrderInfo(){
                let {data:res}= await this.$http.post("admin/shorder/info",{id:this.id});
                if (res.stateCode<0){
                    this.$message.error(res.des);
                    return ;
                }
                console.log("病历数据",res);
                this.order=res.data;

            },


        },
        async created(){
            await this.getOrderInfo();

        }

    });

</script>