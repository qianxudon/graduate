<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>
<%@ page contentType="text/html;charset=UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ include file="law.jsp" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>

    <title>宠物医生信息查看</title>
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
            我的信息
        </h2>
        <div class="description">
        </div>
    </div>
    <table class="smart-table" border="1" cellspacing="1" width="100%">


        <tr>
            <td class="tlabel" width="10%" align="right">工号:</td>
            <td width="*">
                {{doctor.gno}}
            </td>
            <td width="*" colspan="2" rowspan="6">
                <img :src="hostHead+doctor.photo" width="200" height="200"/>

            </td>
        </tr>


        <tr>
            <td class="tlabel" width="10%" align="right">姓名:</td>
            <td width="*">
                {{doctor.name}}
            </td>
        </tr>


        <tr>
            <td class="tlabel" width="10%" align="right">性别:</td>
            <td width="*">
                {{doctor.sex}}
            </td>
        </tr>


        <tr>
            <td class="tlabel" width="10%" align="right">电话:</td>
            <td width="*">
                {{doctor.mobile}}
            </td>
        </tr>



        <tr>
            <td class="tlabel" width="10%" align="right">宠物科室:</td>
            <td width="*">
                {{doctor.ksname}}
            </td>
        </tr>



        <tr>
            <td class="tlabel" width="10%" align="right">职称:</td>
            <td width="*">
                {{doctor.zcname}}
            </td>
        </tr>


        <tr>
            <td class="tlabel" align="right">入职时间:</td>
            <td>
                {{doctor.rzdate}}
            </td>

            <td class="tlabel" width="10%" align="right">民族:</td>
            <td width="*">
                {{doctor.minzu}}
            </td>
        </tr>


        <tr>
            <td class="tlabel" width="10%" align="right">籍贯:</td>
            <td width="*">
                {{doctor.jiguan}}
            </td>

            <td class="tlabel" width="10%" align="right">学历:</td>
            <td width="*">
                {{doctor.xueli}}
            </td>
        </tr>


        <tr>
            <td class="tlabel" width="10%" align="right">介绍:</td>
            <td colspan="3" width="*">
                <div v-html="doctor.des"></div>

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
                "doctor": {},
            }
        },
        methods: {
            //begin load
            async load() {
                let id = "${sessionScope.doctor.id}"
                let util = new VueUtil(this);
                if (id != "") {
                    let url = "admin/doctor/load";
                    let {data: res} = await util.http.post(url, {id: id});
                    console.log("res", res);
                    if (res != null && res.data != null)
                        this.doctor = res.data;
                }
            },//end load

        },
        created() {
            this.load();
        }

    });

</script>