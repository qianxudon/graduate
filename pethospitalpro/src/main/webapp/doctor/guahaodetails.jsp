<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>
<%@ page contentType="text/html;charset=UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ include file="law.jsp" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>

    <title>挂号信息查看</title>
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
        <h2>
            查看挂号
        </h2>
        <div class="description">
        </div>
    </div>
    <table class="smart-table" border="1" cellspacing="1" width="100%">


        <tr>
            <td class="tlabel" width="10%" align="right">病历号:</td>
            <td width="*">
                {{guahao.ddno}}
            </td>
        </tr>


        <tr>
            <td class="tlabel" width="10%" align="right">宠物医生:</td>
            <td width="*">
                {{guahao.doctorname}}
            </td>
        </tr>


        <tr>
            <td class="tlabel" width="10%" align="right">宠物科室:</td>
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
            <td class="tlabel" width="10%" align="right">状态:</td>
            <td width="*">
				<span v-if="guahao.state==1">等待付款</span>
				<span v-if="guahao.state==2">待就诊</span>
				<span v-if="guahao.state==3">已就诊</span>
				<span v-if="guahao.state==8">已取消</span>

            </td>
        </tr>


        <tr>
            <td class="tlabel" width="10%" align="right">费用(元):</td>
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
            <td class="tlabel" width="10%" align="right">说明:</td>
            <td width="*">
                {{guahao.des}}
            </td>
        </tr>


        <tr>
            <td class="tlabel" width="10%" align="right">宠物主人:</td>
            <td width="*">
                {{guahao.hyname}}--{{guahao.hyaccount}}
            </td>
        </tr>


    </table>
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
                actiontype: 'save',
                hostHead: '${pageContext.request.contextPath}',
                "guahao": {},
            }
        },
        methods: {
            //begin load
            async load() {
                let id = "${param.id}"
                let util = new VueUtil(this);
                if (id != "") {
                    let url = "admin/guahao/load";
                    let {data: res} = await util.http.post(url, {id: id});
                    console.log("res", res);
                    if (res != null && res.data != null)
                        this.guahao = res.data;
                }
            },//end load

        },
        created() {
            this.load();
        }

    });

</script>