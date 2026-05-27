<%@ page language="java" import="java.util.*" contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>

<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<%@ include file="law.jsp" %>


<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>

    <title>时间段</title>

    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/bootstrap.css" rel="stylesheet" type="text/css"/>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/font-awesome.css" rel="stylesheet"
          type="text/css"/>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vue.js"></script>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vue-resource-1.3.4.js"></script>
    <link href="${pageContext.request.contextPath}/webui/vue/elementui/theme-chalk/index.css" rel="stylesheet"/>
    <script src="${pageContext.request.contextPath}/webui/vue/elementui/index.js"></script>
    <link href="${pageContext.request.contextPath}/webui/vuecontrol/dwvuecontrol.css" rel="stylesheet"/>
    <script src="${pageContext.request.contextPath}/webui/vuecontrol/dwvuecontrol.umd.js"></script>
    <script src="${pageContext.request.contextPath}/webui/quill/quill.min.js"></script>
    <script src="${pageContext.request.contextPath}/webui/quill/vue-quill-editor.js"></script>
    <link href="${pageContext.request.contextPath}/webui/quill/quill.core.css" rel="stylesheet"/>
    <link href="${pageContext.request.contextPath}/webui/quill/quill.snow.css" rel="stylesheet"/>
    <link href="${pageContext.request.contextPath}/webui/quill/quill.bubble.css" rel="stylesheet"/>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vueutil.js"></script>
    <link href="${pageContext.request.contextPath}/admin/css/web2table.css" rel="stylesheet" type="text/css"/>


</head>

<body>
<div id="app">
    <div class="search-title">
        <h2>
            <div v-if="actiontype=='save'">新建时间段</div>
            <div v-if="actiontype=='update'">编辑时间段</div>
        </h2>
        <div class="description">
        </div>
    </div>


<%--    <table class="smart-table" border="1" cellspacing="1" width="100%">--%>


<%--        <tr>--%>
<%--            <td width="10%" class="tlabel" align="right">名称:</td>--%>
<%--            <td width="*">--%>
<%--                <input name="name" v-model="keshi.name" placeholder="名称"--%>
<%--                       v-validate="{required:true,messages:{required:'请输入名称'}}" class="input-txt" type="text"/>--%>


<%--            </td>--%>
<%--        </tr>--%>


<%--        <tr>--%>
<%--            <td class="tlabel" align="right">图片:</td>--%>
<%--            <td>--%>

<%--                <dw-upload :host-head="hostHead" v-model="keshi.logo"></dw-upload>--%>
<%--            </td>--%>
<%--        </tr>--%>


<%--        <tr>--%>
<%--            <td width="10%" class="tlabel" align="right">重点宠物科室:</td>--%>
<%--            <td width="*">--%>

<%--                <el-radio-group v-model="keshi.important">--%>
<%--                    <el-radio  :label="1">重点</el-radio>--%>
<%--                    <el-radio  :label="0">普通</el-radio>--%>
<%--                </el-radio-group>--%>


<%--            </td>--%>
<%--        </tr>--%>


<%--        <tr>--%>
<%--            <td align="right">说明:</td>--%>
<%--            <td colspan="3">--%>
<%--                <quill-editor v-model="keshi.des" :options="{placeholder: '说明'}"></quill-editor>--%>
<%--            </td>--%>
<%--        </tr>--%>


<%--        <tr>--%>
<%--            <td colspan="4">--%>

<%--                <el-button type="primary" icon="el-icon-check" @click="submitHandler">提交</el-button>--%>

<%--            </td>--%>
<%--        </tr>--%>


<%--    </table>--%>
    <table class="smart-table" border="1" cellspacing="1" width="100%">

        <tr>
            <td width="10%" align="right">开始时间:</td>
            <td width="*">
                <el-time-select
                        placeholder="开始时间"
                        v-model="keshi.begtime"
                        :picker-options="{
                      start: '00:00',
                      step: '00:15',
                      end: '24:00'}">
                </el-time-select>

            </td>
        </tr>


        <tr>
            <td width="10%" align="right">结束时间:</td>
            <td width="*">

                <el-time-select
                        placeholder="结束时间"
                        v-model="keshi.endtime"
                        :picker-options="{
                      start: '00:00',
                      step: '00:15',
                      end: '24:00'}">
                </el-time-select>

            </td>
        </tr>

        <tr>
            <td width="10%" align="right">时长:(小时)</td>
            <td width="*">

                <input name="shichang" v-model="keshi.shichang" placeholder="时长"
                       v-validate="{required:true,number:true,messages:{required:'请输入时长',number:'请输入正确时长'}}" class="input-txt" type="text"/>
            </td>
        </tr>

        <tr>
            <td colspan="4">

                <el-button type="primary" icon="el-icon-check" @click="submitHandler">提交</el-button>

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
    Vue.use(window.VueQuillEditor);
    let vm = new Vue({
        el: "#app",
        data() {
            return {

                actiontype: 'save',
                hostHead: '${pageContext.request.contextPath}',
                fileList: [],
                errors: {},
                "keshi": {
                    "name": "",
                    "logo": "/upload/nopic.jpg",
                    "des": "",
                    "important": "",
                },
                "shijianduan": {
                    "begtime": "08:30",
                    "endtime": "22:30",
                    "shichang":2,
                },
            }
        },
        methods: {
            //begin load
            async load() {
                let id = "${param.id}"
                if (id != "") {
                    this.actiontype = "update";
                    this.pageTitle = "编辑宠物科室";
                    let url = "admin/shijianduan/load";
                    let util = new VueUtil(this);
                    let {data: res} = await util.http.post(url, {id: id});
                    console.log("res", res);
                    if (res != null && res.data != null) {
                        this.keshi = res.data;


                    }
                }
            },//end load
            async submitHandler() {

                let defaultOptions = {
                    url: "admin/shijianduan/save",
                    actionTip: "新增成功"
                };
                if (this.actiontype == "update") {
                    defaultOptions.url = "admin/shijianduan/update";
                    defaultOptions.actionTip = "更新成功";
                }
                const validRes = this.myValidator.valid(this);
                console.log("valRes", validRes);
                if (!validRes)
                    return;


                let util = new VueUtil(this);
                let params = {...this.keshi};
                let {data: res} = await util.http.post(defaultOptions.url, params);
                if (res.stateCode <= 0) {
                    util.alert(res.des, '系统提示', {
                        confirmButtonText: '确定'
                    });
                    return;
                }
                util.message({
                    message: defaultOptions.actionTip,
                    type: 'success',
                    duration: 2000
                });
                window.location.href = this.hostHead + "/admin/shijianduanmanager.jsp";
            },


        },
        created() {
            this.load();
        }

    });

</script>