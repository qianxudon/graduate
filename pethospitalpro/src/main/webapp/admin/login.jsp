<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="zh-cn">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <title>系统登录</title>

    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/bootstrap.min.css" rel="stylesheet">
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/font-awesome.css" rel="stylesheet"/>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/admin/css/login.css">
    <script type='text/javascript' src='${pageContext.request.contextPath}/webui/vue/vue.js'></script>
    <script type='text/javascript' src='${pageContext.request.contextPath}/webui/vue/vue-resource-1.3.4.js'></script>
    <link href="${pageContext.request.contextPath}/webui/vue/elementui/theme-chalk/index.css" rel="stylesheet"/>
    <script src="${pageContext.request.contextPath}/webui/vue/elementui/index.js"></script>
    <link href="${pageContext.request.contextPath}/webui/vuecontrol/dwvuecontrol.css" rel="stylesheet"/>
    <script src="${pageContext.request.contextPath}/webui/vuecontrol/dwvuecontrol.umd.js"></script>


</head>
<body>

<div id="app" class="container">
    <div class="wrap">
        <header><em></em><span>社区宠物医院小程序</span></header>
        <div class="page-bd">


            <div class="login-box">
                <em>

                </em>

                <div class="form">

                    <div class="name form-row">
                        <i></i>
                        <input type="text" name="username" v-model="username" class="input"
                               placeholder="请输入用户名"/>
                    </div>
                    <div class="password form-row">
                        <i></i><input type="password" name="password" class="input" v-model="password"
                                      placeholder="请输入密码"/>
                    </div>

                    <div class="form-row">
                        <div class="usertype">
                            <el-radio-group v-model="usertype">
                                <el-radio :label="2">宠物医生</el-radio>
                                <el-radio :label="1">管理员</el-radio>

                            </el-radio-group>

                        </div>
                    </div>

                    <button @click="loginHandler" style="cursor: pointer">登录</button>

                    <p class="regist"><span></span>
                    </p>
                    <p class="regist"></p>
                    <div class="clear">${requestScope.errmsg}</div>
                </div>

            </div>

            <div  class="carousel-con">
                <el-carousel  height="650px" :interval="5000" arrow="always">
                    <el-carousel-item v-for="(jdt,index) in listJiaodiantu" :key="index">

                        <img class="image" :src="hostHead+jdt.tupian " />

                    </el-carousel-item>
                </el-carousel>
            </div>




        </div>

    </div>
</div>
</body>
</html>


<script type="text/javascript">

    if (top.window != window)
        top.location.href = "login.jsp";

    Vue.http.options.root = '${pageContext.request.contextPath}';
    Vue.http.options.emulateJSON = true;
    Vue.http.options.xhr = {withCredentials: true};
    let  vue=new Vue({
        el:"#app",
        data(){
            return {

                username: "",
                password: "",
                usertype:1,
                listJiaodiantu:[],
                hostHead: '${pageContext.request.contextPath}'
            }
        },
        mounted(){
            this.getJiaodiantu();
        },
        methods:{
            getJiaodiantu() {
                let url = "admin/jiaodiantu/list";
                this.$http.post(url,{"ispaged":"-1"}).then(res => {
                    //console.log(res.data);
                    this.listJiaodiantu = res.data.data;

                });
            },
            loginHandler(){
                if (this.username==null||this.username==""){
                    this.$message.error("请输入用户名");
                    return;
                }
                if (this.password==null||this.password==""){
                    this.$message.error("请输入密码");
                    return;
                }

                this.$http.post("admin/login",{
                    username:this.username,
                    password:this.password,
                    usertype:this.usertype
                }).then(res => {
                    console.log(res.data);
                    let data=res.data;
                    if(data.stateCode<0){
                        this.$message.error(data.des);
                        this.loading=false;
                        return;
                    }

                    if (this.usertype==1)
                        window.location="${pageContext.request.contextPath}/admin/index.jsp";
                    if (this.usertype==2)
                        window.location="${pageContext.request.contextPath}/doctor/index.jsp";

                });
            }
        }

    });

</script>
