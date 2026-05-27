<%@ page language="java" import="java.util.*" contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>

<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<%@ include file="law.jsp" %>


<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>

    <title>宠物医生</title>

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
            <div v-if="actiontype=='save'">新建宠物医生</div>
            <div v-if="actiontype=='update'">编辑宠物医生</div>
        </h2>
        <div class="description">
        </div>
    </div>


    <table class="smart-table" border="1" cellspacing="1" width="100%">


        <tr>
            <td width="10%" class="tlabel" align="right">工号:</td>
            <td width="*">
                <input name="gno" v-model="doctor.gno" placeholder="工号"
                       v-validate="{required:true,messages:{required:'请输入工号'}}" class="input-txt" type="text"/>


            </td>
			<td colspan="2" rowspan="6">

				<dw-upload :host-head="hostHead" v-model="doctor.photo"></dw-upload>
			</td>
        </tr>


		<tr>
			<td width="10%" class="tlabel" align="right">密码:</td>
			<td width="*">
				<input name="password" v-model="doctor.password" placeholder="密码"
					   v-validate="{required:true,messages:{required:'请输入密码'}}" class="input-txt" type="password"/>


			</td>
		</tr>



		<tr>
            <td width="10%" class="tlabel" align="right">姓名:</td>
            <td width="*">
                <input name="name" v-model="doctor.name" placeholder="姓名"
                       v-validate="{required:true,messages:{required:'请输入姓名'}}" class="input-txt" type="text"/>


            </td>
        </tr>


        <tr>
            <td width="10%" class="tlabel" align="right">性别:</td>
            <td width="*">
                 <el-radio-group v-model="doctor.sex">
					 <el-radio label="男"></el-radio>
					 <el-radio label="女"></el-radio>
				 </el-radio-group>
            </td>
        </tr>


        <tr>
            <td width="10%" class="tlabel" align="right">电话:</td>
            <td width="*">
                <input name="mobile" v-model="doctor.mobile" placeholder="电话"
                       v-validate="{required:true,messages:{required:'请输入电话'}}" class="input-txt" type="text"/>


            </td>
        </tr>


        <tr>
            <td width="10%" class="tlabel" align="right">宠物科室:</td>
            <td width="*">
				<dw-dropdownlist name="ksid" v-model="doctor.ksid"  :url="hostHead+'/admin/keshi/list?ispaged=-1'"></dw-dropdownlist>
            </td>
        </tr>





        <tr>
            <td width="10%" class="tlabel" align="right">职称:</td>
            <td width="*">

                <dw-dropdownlist name="zcid" v-model="doctor.zcid"  :url="hostHead+'/admin/prolevel/list?ispaged=-1'"></dw-dropdownlist>


            </td>

            <td width="10%" class="tlabel" align="right">入职时间:</td>
            <td width="*">
                <el-date-picker v-model="doctor.rzdate" format="yyyy-MM-dd" value-format="yyyy-MM-dd" type="date"
                                placeholder="选择日期">
                </el-date-picker>
            </td>
        </tr>


        <tr>
            <td width="10%" class="tlabel" align="right">民族:</td>
            <td width="*">
                <input name="minzu" v-model="doctor.minzu" placeholder="民族"
                       v-validate="{required:true,messages:{required:'请输入民族'}}" class="input-txt" type="text"/>


            </td>

            <td width="10%" class="tlabel" align="right">籍贯:</td>
            <td width="*">
                <input name="jiguan" v-model="doctor.jiguan" placeholder="籍贯"
                       v-validate="{required:true,messages:{required:'请输入籍贯'}}" class="input-txt" type="text"/>


            </td>
        </tr>


        <tr>
            <td width="10%" class="tlabel" align="right">学历:</td>
            <td width="*">

				<el-select v-model="doctor.xueli">
					<el-option label="硕士" value="硕士"></el-option>
					<el-option label="博士" value="博士"></el-option>
					<el-option label="本科" value="本科"></el-option>
					<el-option label="其他" value="其他"></el-option>
				</el-select>

            </td>
        </tr>


        <tr>
            <td align="right">介绍:</td>
            <td colspan="3">
                <quill-editor v-model="doctor.des" :options="{placeholder: '介绍'}"></quill-editor>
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
                "doctor": {
                    "gno": "",
                    "name": "",
                    "sex": "男",
                    "mobile": "",
                    "photo": "/upload/nopic.jpg",
                    "ksid": 1,
                    "password": "",
                    "zcid": 1,
                    "rzdate": new Date().format("yyyy-MM-dd"),
                    "minzu": "",
                    "jiguan": "",
                    "xueli": "硕士",
                    "des": "",
                },
            }
        },
        methods: {
            //begin load
            async load() {
                let id = "${param.id}"


                this.doctor.rzdate = new Date().toLocaleDateString().split('/').join('-');


                if (id != "") {
                    this.actiontype = "update";
                    this.pageTitle = "编辑宠物医生";
                    let url = "admin/doctor/load";
                    let util = new VueUtil(this);
                    let {data: res} = await util.http.post(url, {id: id});
                    console.log("res", res);
                    if (res != null && res.data != null) {
                        this.doctor = res.data;


                    }
                }
            },//end load
            async submitHandler() {

                let defaultOptions = {
                    url: "admin/doctor/save",
                    actionTip: "宠物医生新增成功"
                };
                if (this.actiontype == "update") {
                    defaultOptions.url = "admin/doctor/update";
                    defaultOptions.actionTip = "宠物医生更新成功";
                }
                const validRes = this.myValidator.valid(this);
                console.log("valRes", validRes);
                if (!validRes)
                    return;


                let util = new VueUtil(this);
                let params = {...this.doctor};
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
                window.location.href = this.hostHead + "/admin/doctormanager.jsp";
            },


        },
        created() {
            this.load();
        }

    });

</script>