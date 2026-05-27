<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>
<%@ page contentType="text/html;charset=UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ include file="law.jsp" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>

    <title>系统设置信息查看</title>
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
            查看系统设置
        </h2>
        <div class="description">
        </div>
    </div>
    <div class="action-details">

        <el-button-group>
            <el-button @click="deleteRec"  type="danger" icon="el-icon-delete"> 删除</el-button>
            <a  class="el-button el-button--primary"  :href="hostHead+'/admin/sysconfigitemadd.jsp?cfgid='+sysconfig.id"><i class="el-icon-plus"></i>新增</a>
        </el-button-group>

    </div>

    <table  width="100%" border="0" cellspacing="0" cellpadding="0" class="ui-record-table">
        <thead>
        <tr >
            <th >
                <input type="checkbox" @click="selectedAllHandler" v-model="selectedAll"/>
            </th>
            <th><b>标题</b></th>
            <th><b>类型</b></th>
            <th>
                操作
            </th>

        </tr>

        </thead>
        <tbody>
        <tr v-for="(sysconfigitem,index) in  sysconfig.cfgitems" :key="sysconfigitem.id">
            <td>
                <input  class="check" name="ids" type="checkbox" v-model="sysconfigitem.rowSelected" />
            </td>
            <td>
                {{sysconfigitem.title}}
            </td>
            <td>
                <el-tag v-if="sysconfigitem.type==1">内部显示</el-tag>
                <el-tag v-if="sysconfigitem.type==2">外部显示</el-tag>
            </td>

            <td >
                <div class="btn-group">
                    <a class="el-button el-button--primary is-circle"  :href="hostHead+'/admin/sysconfigitemadd.jsp?id='+sysconfigitem.id"><i class="el-icon-edit"></i></a>
                </div>
            </td>
        </tr>

        <tr v-if="sysconfig.cfgitem!=null&&sysconfig.cfgitems.length==0">
            <td colspan="20">
                没有相关设置项信息
            </td>
        </tr>


        </tbody>
    </table>

    <div class="clear"></div>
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

                hostHead: '${pageContext.request.contextPath}',
                "sysconfig": {},
                selectedAll: false,
            }
        },
        methods: {
            //begin load
            async load() {
                let id = "${param.id}"
                let util = new VueUtil(this);
                if (id != "") {
                    let url = "admin/sysconfig/load";
                    let {data: res} = await util.http.post(url, {id: id});
                    console.log("res", res);
                    if (res != null && res.data != null)
                        this.sysconfig = res.data;
                }
            },//end load

            async deleteRec() {
                let url = "admin/sysconfigitem/delete";
                let util = new VueUtil(this);
                let hasChecked = this.sysconfig.cfgitems.some(c => {
                    return c.rowSelected == true;
                });
                if (!hasChecked) {
                    util.alert('请选择需要删除的记录', '系统提示', {
                        confirmButtonText: '确定'
                    });
                    return;
                }

                let ids = this.sysconfig.cfgitems.filter(c => c.rowSelected).map(c => c.id);
                let res = util.confirm('是否要删除数据?', '系统提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                }).then(() => {
                    util.http.post(url, {ids}, {emulateJSON: false}).then(res => {
                        if (res.data != null && res.data.stateCode > 0) {
                            this.load();
                        }
                    });
                }).catch(() => {
                });
            },
            selectedAllHandler() {
                console.log(this.selectedAll);
                if (this.sysconfig.cfgitems != null) {
                    this.sysconfig.cfgitems.forEach(c => {
                        c.rowSelected = !this.selectedAll;
                    });
                }
            }

        },
        created() {
            this.load();
        }

    });

</script>