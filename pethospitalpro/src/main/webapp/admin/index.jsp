<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
 <%@ include file="law.jsp" %>
 <%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <meta name="renderer" content="webkit">
    <title>首页</title>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/bootstrap.min.css" rel="stylesheet">
    <link href="${pageContext.request.contextPath}/admin/css/style.css" rel="stylesheet" />
    <link rel="stylesheet" href="${pageContext.request.contextPath}/webui/bootstrap/css/font-awesome.css">
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/jquery/jquery-1.12.4.min.js"></script>
    <link href="${pageContext.request.contextPath}/webui/jquery-confirm/jquery-confirm.css" rel="stylesheet" />
    <script src="${pageContext.request.contextPath}/webui/jquery-confirm/jquery-confirm.min.js"></script>
    <link href="${pageContext.request.contextPath}/webui/jquery-toast/jquery.toast.css" rel="stylesheet" />
    <script  src="${pageContext.request.contextPath}/webui/jquery-toast/jquery.toast.js"></script>
    <script type="text/javascript">
        $(function () {

            $(".btn-exit").click(function () {


                $.confirm({
                    title: '系统提示',
                    icon: 'fa fa-warning',
                    content: '确定要离开系统吗?',
                    confirmButton: '确定',
                    confirmButtonClass: 'btn-primary',
                    cancelButton: '取消',
                    cancelButtonClass: 'btn-default btn',
                    closeIcon: true,
                    confirm: function () {

                        $.ajax({
                            url: "${pageContext.request.contextPath}/adminuser/exit",
                            method: 'POST',
                            data:{
                              usertype:1
                            },
                            dataType: 'json',
                            success: function (dataText) {
                                window.location.reload();
                            },
                            error: function (XMLHttpRequest, textStatus, errorThrown) {
                                alert(XMLHttpRequest.status + errorThrown);
                            }
                        });
                    }
                });//confirm end

            });//click end

            $("ul.nav-second-level>li").click(function () {
                if ($("#side-menu>li").hasClass("active"))
                    $("#side-menu>li").removeClass("active");
                if ($("#side-menu li>ul").hasClass("in"))
                    $("#side-menu li>ul").removeClass("in");
                let  $this=$(this);
                $this.parent("ul").closest("li").addClass("active");
                if(!$this.closest("ul").hasClass("in"))
                    $this.closest("ul").addClass("in");
                if ($(".nav-second-level li").hasClass("active"))
                    $(".nav-second-level li").removeClass("active");
                $(this).addClass("active");
            });


        });
</script>
    <style>
        body{
           overflow-y: hidden;
        }
    </style>
</head>
<body >
<div id="wrapper">
    <nav class="navbar-default navbar-static-side" role="navigation">
        <div class="sidebar-collapse">
            <ul class="nav" id="side-menu">
                <li class="nav-header">
                    <div class="dropdown profile-element">
                            <span>
                                <img alt="image" class="img-circle" src="${pageContext.request.contextPath}${sessionScope.users.xiangpian}" />
                            </span>
                        <a data-toggle="dropdown" class="dropdown-toggle" href="#">
                                <span class="clear">
                                    <span class="block m-t-xs">
                                        <strong class="font-bold">${sessionScope.users.username}</strong>
                                    </span> <span class="text-muted text-xs block">${sessionScope.users.realname}(${sessionScope.users.rolename})<b class="caret"></b></span>
                                </span>
                        </a>
                        <ul class="dropdown-menu animated fadeInRight m-t-xs">
                            <li><a target="main" href="${pageContext.request.contextPath}/admin/accountinfo.jsp">用户信息</a></li>
                            <li><a target="main" href="${pageContext.request.contextPath}/admin/modifypw.jsp">修改密码</a></li>
                            <li><a target="main" href="${pageContext.request.contextPath}/admin/modifyinfo.jsp">编辑账户</a></li>
                            <li class="divider"></li>
                            <li><a class="btn-exit" href="#">退出</a></li>
                        </ul>
                    </div>
                    <div class="logo-element">
                        挂号
                    </div>
                </li>


                <li >
                    <a href="#"><i class="fa fa-th-large"></i> <span class="nav-label">社区宠物医院管理</span> <span class="fa arrow"></span></a>
                    <ul class="nav nav-second-level">


                        <li><a href="${pageContext.request.contextPath}/admin/doctormanager.jsp" target="main"><i class="fa fa-calendar"></i>宠物医生管理</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/keshimanager.jsp" target="main"><i class="fa fa-calendar"></i>宠物科室管理</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/guahaomanager.jsp" target="main"><i class="fa fa-calendar"></i>挂号管理</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/prolevelmanager.jsp" target="main"><i class="fa fa-calendar"></i>挂号费用设置</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/paibanmanager.jsp" target="main"><i class="fa fa-calendar"></i>排班管理</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/shijianduanmanager.jsp" target="main"><i class="fa fa-calendar"></i>时间段管理</a></li>
                        <li>
                            <a target="main" href="${pageContext.request.contextPath}/admin/statisticsmanager.jsp"><i class="fa fa-calendar"></i>统计分析</a>
                        </li>
                    </ul>
                </li>



                <li >
                    <a href="#"><i class="fa fa-th-large"></i> <span class="nav-label">宠物医院服务管理</span> <span class="fa arrow"></span></a>
                    <ul class="nav nav-second-level">
                        <li><a href="${pageContext.request.contextPath}/admin/shangpinmanager.jsp" target="main"><i class="fa fa-calendar"></i>宠物服务管理</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/shangpinadd.jsp" target="main"><i class="fa fa-calendar"></i>宠物服务新增</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/spcategorymanager.jsp" target="main"><i class="fa fa-calendar"></i>宠物服务类别</a></li>

                    </ul>
                </li>
                <li >
                    <a href="#"><i class="fa fa-th-large"></i> <span class="nav-label">宠物知识管理</span> <span class="fa arrow"></span></a>
                    <ul class="nav nav-second-level">
                        <li><a href="${pageContext.request.contextPath}/admin/xinximanager.jsp" target="main"><i class="fa fa-calendar"></i>宠物知识管理</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/xinxiadd.jsp" target="main"><i class="fa fa-calendar"></i>发布宠物知识</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/lanmumanager.jsp" target="main"><i class="fa fa-calendar"></i>宠物知识分类管理</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/jiaodiantumanager.jsp" target="main"><i class="fa fa-calendar"></i>轮播图管理</a></li>


                    </ul>
                </li>


                <li >
                    <a href="#"><i class="fa fa-th-large"></i> <span class="nav-label">用户管理</span> <span class="fa arrow"></span></a>
                    <ul class="nav nav-second-level">
                        <li><a href="${pageContext.request.contextPath}/admin/huiyuanmanager.jsp" target="main"><i class="fa fa-calendar"></i>宠物主人管理</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/usersmanager.jsp" target="main"><i class="fa fa-calendar"></i>后台用户管理</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/sysrolemanager.jsp" target="main"><i class="fa fa-calendar"></i>角色管理</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/usersadd.jsp" target="main"><i class="fa fa-calendar"></i>新增后台用户</a></li>

                    </ul>
                </li>

                <li >
                    <a href="#"><i class="fa fa-th-large"></i> <span class="nav-label">我的账户</span> <span class="fa arrow"></span></a>
                    <ul class="nav nav-second-level">
                        <li><a href="${pageContext.request.contextPath}/admin/accountinfo.jsp" target="main"><i class="fa fa-calendar"></i>账户信息</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/modifyinfo.jsp" target="main"><i class="fa fa-calendar"></i>编辑账户</a></li>
                        <li><a href="${pageContext.request.contextPath}/admin/modifypw.jsp" target="main"><i class="fa fa-calendar"></i>修改密码</a></li>

                    </ul>
                </li>

            </ul>

        </div>
    </nav>

    <div id="page-wrapper" class="white-bg dashbard-1">
       <div style="height:100%;">
           <div style="height:8%;" class="border-bottom">
               <nav class="navbar navbar-static-top" role="navigation" style="margin-bottom: 0">
                   <div class="navbar-header">
                       <a class="navbar-minimalize minimalize-styl-2 btn btn-primary " href="#"><i class="fa fa-bars"></i> </a>

                   </div>
                   <ul class="nav navbar-top-links navbar-right">

                       <li>
                           <span class="m-r-sm text-muted welcome-message">社区宠物医院小程序</span>
                       </li>



                       <li>
                           <a href="#" class="btn-exit">
                               <i class="fa fa-sign-out"></i> 退出
                           </a>
                       </li>
                   </ul>

               </nav>
           </div>

           <iframe style="width: 100%;height:92%; " scrolling="auto"  frameborder="0" src="${pageContext.request.contextPath}/admin/usersmanager.jsp" name="main" ></iframe>
       </div>



    </div>
</div>
</body>
</html>

<script src="${pageContext.request.contextPath}/webui/bootstrap/js/bootstrap.js"></script>
<script src="${pageContext.request.contextPath}/webui/metisMenu/jquery.metisMenu.js"></script>
<script src="${pageContext.request.contextPath}/admin/js/inspinia.js"></script>