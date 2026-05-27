<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>

<%@ include file="law.jsp" %>

<!DOCTYPE html >
<html>
<head>

    <title>药品管理</title>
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
        <h2>药品管理</h2>
        <div class="description">

        </div>
    </div>

    <!-- 搜索控件开始 -->
    <div class="search-options">


        <table cellspacing="0" width="100%">
            <tbody>

            <tr>
                <td>


                   药品名称:<input name="name" @keyup.enter="search" v-model="name" class="input-txt" type="text"/>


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
        <div class="btn-group">

            <!--{{export-view}}-->
            <el-button type="danger" icon="el-icon-delete" @click="deleteRec">删除</el-button>
        </div>
    </div>

    <table id="shangpin" width="100%" border="0" cellspacing="0" cellpadding="0" class="ui-record-table">
        <thead>
        <tr>
            <th>
                <input type="checkbox" @click="selectedAllHandler" v-model="selectedAll"/>
            </th>


            <th width="280"><b>名称</b></th>


            <th><b>宠物服务类别</b></th>



            <th><b>价格（元）</b></th>


            <th><b>品牌</b></th>


            <th><b>型号</b></th>


            <th><b>库存</b></th>

            <th><b>创建时间</b></th>


            <th>
                操作
            </th>

        </tr>

        </thead>
        <tbody>


        <tr v-for="(shangpin,index) in  listShangpin" :key="shangpin.id">
            <td>
                <input class="check" name="ids" type="checkbox" v-model="shangpin.rowSelected"/>


            </td>


            <td>
                {{shangpin.name}}
            </td>


            <td>
                {{shangpin.typename}}
            </td>



            <td>
                {{shangpin.price}}¥
            </td>


            <td>
                {{shangpin.pinpai}}
            </td>



            <td>
                {{shangpin.xinghao}}
            </td>


            <td>
                {{shangpin.kucun}}{{shangpin.danwei}}
            </td>



            <td>
                {{shangpin.createtime}}
            </td>


            <td>
                <div class="btn-group">
                    <span @click="showInfo(shangpin)" class="btn btn-primary" ><i class="fa fa-plus"></i>加库存</span>
                    <a class="btn btn-danger" :href="hostHead+'/admin/shangpinadd.jsp?id='+shangpin.id"><i class="fa fa-edit"></i>修改</a>
                    <a class="btn btn-success" :href="hostHead+'/admin/shangpindetails.jsp?id='+shangpin.id"><i class="fa fa-book"></i>查看</a>
                </div>
            </td>
        </tr>

        <tr v-if="listShangpin.length==0">
            <td colspan="20">
                没有相关药品信息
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


    <el-dialog title="添加库存" :visible.sync="addstockdlg">

        <table cellpadding="0" cellspacing="1" border="1" class="grid" width="100%">


            <tr>
                <td width="15%" align="right">名称:</td>
                <td width="*">
                    {{shangpin.name}}
                </td>
                <td colspan="2" rowspan="6" width="*">
                    <img width="200" height="200" :src="hostHead+shangpin.tupian"/>

                </td>
            </tr>


            <tr>
                <td  align="right">宠物服务类别:</td>
                <td width="*">
                    {{shangpin.typename}}
                </td>
            </tr>


            <tr>
                <td  align="right">价格（元）:</td>
                <td width="*">
                    {{shangpin.price}}¥
                </td>
            </tr>


            <tr>
                <td  align="right">品牌:</td>
                <td width="*">
                    {{shangpin.pinpai}}
                </td>
            </tr>



            <tr>
                <td  align="right">型号:</td>
                <td width="*">
                    {{shangpin.xinghao}}
                </td>
            </tr>


            <tr>
                <td  align="right">库存:</td>
                <td colspan="3" width="*">
                    <el-input-number v-model="shuliang"  :min="1"  label="库存"></el-input-number>{{shangpin.danwei}}
                </td>
            </tr>






        </table>
        <div slot="footer" class="dialog-footer">
            <el-button type="primary" @click="submitHandler">确 定</el-button>
            <el-button @click="addstockdlg=false">取 消</el-button>
        </div>


    </el-dialog>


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
                listShangpin: [],
                pageindex: 1, //初始页
                pagesize: 10,
                total: 10,
                shuliang:100,

                addstockdlg:false,
                "shangpin": {},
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
            showInfo(shangpin){
                this.shangpin=shangpin;
                this.addstockdlg=true;
            },
            async search() {
                let url = "admin/shangpin/list";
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
                    this.listShangpin = pageInfo.list;
                    console.log(pageInfo);
                }
            },
            async deleteRec() {
                let url = "admin/shangpin/delete";
                let util = new VueUtil(this);
                let hasChecked = this.listShangpin.some(c => {
                    return c.rowSelected == true;
                });
                if (!hasChecked) {
                    util.alert('请选择需要删除的记录', '系统提示', {
                        confirmButtonText: '确定'
                    });
                    return;
                }

                let ids = this.listShangpin.filter(c => c.rowSelected).map(c => c.id);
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
            selectedAllHandler() {
                console.log(this.selectedAll);
                if (this.listShangpin != null) {
                    this.listShangpin.forEach(c => {
                        c.rowSelected = !this.selectedAll;
                    });
                }
            },
            async submitHandler(){
                let url="admin/shangpin/addstock";

                let {data:res}=await this.$http.post(url, {
                    id:this.shangpin.id,
                    shuliang:this.shuliang,
                    danwei:this.shangpin.danwei
                });
                if (res!=null&&res.stateCode<0){
                    this.$message.error(res.des);
                    return ;
                }
                this.$message.success("库存更新成功");
                this.addstockdlg=false;
                this.search();

            }
        },
        created() {
            this.search();
        }
    });

</script>
