<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>
<%@ page contentType="text/html;charset=UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ include file="law.jsp" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>

    <title>药品信息查看</title>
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
            查看药品
        </h2>
        <div class="description">
        </div>
    </div>
    <table cellpadding="0" cellspacing="1" border="1" class="grid" width="100%">


        <tr>
            <td width="10%" align="right">名称:</td>
            <td width="*">
                {{shangpin.name}}
            </td>
        </tr>


        <tr>
            <td width="10%" align="right">宠物服务类别:</td>
            <td width="*">
                {{shangpin.typename}}
            </td>
        </tr>


        <tr>
            <td width="10%" align="right">图片:</td>
            <td width="*">
                <img width="200" height="200" :src="hostHead+shangpin.tupian"/>

            </td>
        </tr>


        <tr>
            <td width="10%" align="right">价格（元）:</td>
            <td width="*">
                {{shangpin.price}}¥
            </td>
        </tr>


        <tr>
            <td width="10%" align="right">品牌:</td>
            <td width="*">
                {{shangpin.pinpai}}
            </td>
        </tr>



        <tr>
            <td width="10%" align="right">型号:</td>
            <td width="*">
                {{shangpin.xinghao}}
            </td>
        </tr>


        <tr>
            <td width="10%" align="right">库存:</td>
            <td width="*">
                {{shangpin.kucun}}{{shangpin.danwei}}
            </td>
        </tr>



        <tr>
            <td align="right">创建时间:</td>
            <td>
                {{shangpin.createtime}}
            </td>
        </tr>


        <tr>
            <td align="right">说明:</td>
            <td>
                <div v-html="shangpin.des"></div>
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
                "shangpin": {},
            }
        },
        methods: {
            //begin load
            async load() {
                let id = "${param.id}"
                let util = new VueUtil(this);
                if (id != "") {
                    let url = "admin/shangpin/load";
                    let {data: res} = await util.http.post(url, {id: id});
                    console.log("res", res);
                    if (res != null && res.data != null)
                        this.shangpin = res.data;
                }
            },//end load

        },
        created() {
            this.load();
        }

    });

</script>