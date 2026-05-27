<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>

<%@ include file="law.jsp" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>

    <title>宠物医生管理</title>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/bootstrap.css" rel="stylesheet" type="text/css"/>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/font-awesome.css" rel="stylesheet"  type="text/css"/>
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
        <h2>宠物医生管理</h2>
        <div class="description">

        </div>
    </div>

    <!-- 搜索控件开始 -->
    <div class="search-options">


        <table cellspacing="0" width="100%">
            <tbody>

            <tr>
                <td>


                 姓名:   <input name="name" @keyup.enter="search" v-model="name" class="input-txt" type="text"/>


                    <el-button type="success" icon="el-icon-search" @click="search">搜索</el-button>
                </td>
            </tr>
            </tbody>
        </table>


    </div>
    <!-- 搜索控件结束 -->

    <div class="clear">
    </div>


    <div class="action-details">
        <el-button-group>
            <!--{{export-view}}-->
            <el-button type="danger" icon="el-icon-delete" @click="deleteRec">删除</el-button>
            <a class="el-button el-button--primary" href="${pageContext.request.contextPath}/admin/doctoradd.jsp"><i
                    class="el-icon-plus"></i>新建宠物医生</a>
        </el-button-group>
    </div>

    <table id="doctor" width="100%" border="0" cellspacing="0" cellpadding="0" class="ui-record-table">
        <thead>
        <tr>
            <th>
                <input type="checkbox" @click="selectedAllHandler" v-model="selectedAll"/>
            </th>


            <th><b>工号</b></th>


            <th><b>姓名</b></th>


            <th><b>性别</b></th>


            <th><b>电话</b></th>


            <th><b>宠物科室</b></th>


            <th><b>职称</b></th>


            <th><b>入职时间</b></th>


            <th><b>民族</b></th>


            <th><b>籍贯</b></th>


            <th><b>学历</b></th>


            <th>
                操作
            </th>

        </tr>

        </thead>
        <tbody>


        <tr v-for="(doctor,index) in  listDoctor" :key="doctor.id">
            <td>
                <input class="check" name="ids" type="checkbox" v-model="doctor.rowSelected"/>


            </td>


            <td>
                {{doctor.gno}}
            </td>


            <td>
                {{doctor.name}}
            </td>


            <td>
                {{doctor.sex}}
            </td>


            <td>
                {{doctor.mobile}}
            </td>


            <td>
                {{doctor.ksname}}
            </td>


            <td>
                {{doctor.zcname}}
            </td>


            <td>
                {{doctor.rzdate}}
            </td>


            <td>
                {{doctor.minzu}}
            </td>


            <td>
                {{doctor.jiguan}}
            </td>


            <td>
                {{doctor.xueli}}
            </td>



            <td>
                <div class="btn-group">
                    <a class="btn btn-danger" :href="hostHead+'/admin/doctoradd.jsp?id='+doctor.id"><i
                            class="fa fa-edit"></i>修改</a>
                    <a class="btn btn-success" :href="hostHead+'/admin/doctordetails.jsp?id='+doctor.id"><i
                            class="fa fa-book"></i>查看</a>
                </div>
            </td>
        </tr>

        <tr v-if="listDoctor.length==0">
            <td colspan="20">
                没有相关宠物医生信息
            </td>
        </tr>


        </tbody>
    </table>
    <el-pagination
            @size-change="pagesizeChange"
            @current-change="pageindexChange"
            :current-page="pageindex"
            :page-sizes="[pagesize]"
            :page-size="pagesize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total">
    </el-pagination>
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


                "name": "",


                hostHead: "${pageContext.request.contextPath}",
                selectedAll: false,
                listDoctor: [],
                pageindex: 1, //初始页
                pagesize: 10,
                total: 0
            }

        },
        methods: {
            pagesizeChange: function (pagesize) {
                this.pagesize = pagesize;
            },
            pageindexChange: function (pageindex) {
                this.pageindex = pageindex;
                console.log(this.pageindex);
                this.search();
            },
            async search() {
                let url = "admin/doctor/list";
                let param = {
                    currentpageindex: this.pageindex,
                    pagesize: this.pagesize,
                    "name": this.name,
                };
                let util = new VueUtil(this);
                console.log("this.pageindex=" + this.pageindex);
                let res = await util.http.post(url, param);
                if (res.data != null) {
                    let pageInfo = res.data.data;
                    this.total = pageInfo.total;
                    this.listDoctor = pageInfo.list;
                    console.log(pageInfo);
                }
            },
            async deleteRec() {
                let url = "admin/doctor/delete";
                let util = new VueUtil(this);
                let hasChecked = this.listDoctor.some(c => {
                    return c.rowSelected == true;
                });
                if (!hasChecked) {
                    util.alert('请选择需要删除的记录', '系统提示', {
                        confirmButtonText: '确定'
                    });
                    return;
                }

                let ids = this.listDoctor.filter(c => c.rowSelected).map(c => c.id);
                let res = util.confirm('是否要删除数据?', '系统提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                }).then(() => {
                    util.http.post(url, {ids}, {emulateJSON: false}).then(res => {
                        if (res.data != null && res.data.stateCode > 0) {
                            this.search();
                        }
                    });
                }).catch(() => {
                });
            },
            exportHandler() {
                window.location.href = this.hostHead + "/admin/doctor/expor";
            },
            selectedAllHandler() {
                console.log(this.selectedAll);
                if (this.listDoctor != null) {
                    this.listDoctor.forEach(c => {
                        c.rowSelected = !this.selectedAll;
                    });
                }
            }
        },
        created() {
            this.search();
        }
    });

</script>
