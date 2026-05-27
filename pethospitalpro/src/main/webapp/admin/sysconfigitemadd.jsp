<%@ page language="java" import="java.util.*" contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>

<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<%@ include file="law.jsp" %>


<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>

    <title>设置项</title>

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
            新建设置项
        </h2>
        <div class="description">
        </div>
    </div>


    <table class="grid" cellspacing="1" width="100%">


        <tr>
            <td width="10%" align="right">标题:</td>
            <td width="*">
                <input name="title" v-model="sysconfigitem.title" placeholder="标题"
                       v-validate="{required:true,messages:{required:'请输入标题'}}" class="input-txt" type="text"/>
            </td>
        </tr>


        <tr>
            <td align="right">类型:</td>
            <td>
                <el-radio-group v-model="sysconfigitem.type">
                    <el-radio-button label="1">内部显示</el-radio-button>
                    <el-radio-button label="2">外部显示</el-radio-button>

                </el-radio-group>
            </td>
        </tr>

        <tr v-if="sysconfigitem.type==2">
            <td width="10%" align="right">链接:</td>
            <td width="*">
                <input name="href" v-model="sysconfigitem.href" placeholder="链接"
                       v-validate="{required:true,messages:{required:'请输入链接'}}" class="input-txt" type="text"/>
            </td>
        </tr>


        <tr v-if="sysconfigitem.type==1">
            <td align="right">内容:</td>
            <td colspan="3">
                <quill-editor v-model="sysconfigitem.dcontent" :options="{placeholder: '内容'}"></quill-editor>
            </td>
        </tr>


        <tr>
            <td colspan="4">

                <el-button @click="submitHandler" type="danger" icon="el-icon-check">提交</el-button>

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
                errors: {},
                sysconfigitem: {
                    "title": "",
                    "dcontent": "",
                     "type":1,
                     "href":"",
                    "cfgid": "",
                }
            }
        },
        methods: {
            //begin load
            async load() {
                let id = "${param.id}";
                if ("${param.cfgid}"!="")
                     this.sysconfigitem.cfgid="${param.cfgid}";
                if (id != "") {
                    this.actiontype = "update";
                    this.pageTitle = "编辑设置项";
                    let url = "admin/sysconfigitem/load";
                    let util = new VueUtil(this);
                    let {data: res} = await util.http.post(url, {id: id});
                    console.log("res", res);
                    if (res != null && res.data != null)
                        this.sysconfigitem = res.data;
                }
            },//end load
            async submitHandler() {

                let defaultOptions = {
                    url: "admin/sysconfigitem/save",
                    actionTip: "设置项新增成功"
                };
                if (this.actiontype == "update") {
                    defaultOptions.url = "admin/sysconfigitem/update";
                    defaultOptions.actionTip = "设置项更新成功";
                }
                const  validRes=this.myValidator.valid(this);
                if (!validRes)
                    return ;
                let util = new VueUtil(this);
                let params = {...this.sysconfigitem};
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
                window.location.href = this.hostHead + "/admin/sysconfigdetails.jsp?id="+this.sysconfigitem.cfgid;
            }
        },
        created() {
            this.load();
        }

    });

</script>