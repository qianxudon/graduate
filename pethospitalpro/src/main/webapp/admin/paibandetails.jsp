<%@ page language="java" import="java.util.*" pageEncoding="UTF-8"%>
<%@ page  contentType="text/html;charset=UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<%@ include file="law.jsp"%>
<%
    String  id=request.getParameter("id");
     PaibanService paibanSrv=BeansUtil.getBean("paibanService",  PaibanService.class);
    if( id!=null)
    {
      Paiban temobjpaiban=paibanSrv.load(" where id="+ id);
      request.setAttribute("paiban",temobjpaiban);
    }
%>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
 <head>
  <title>排班信息查看</title>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/jquery/jquery-1.8.3.min.js"></script>
     <link href="${pageContext.request.contextPath}/admin/css/web2table.css" rel="stylesheet" type="text/css" />
</head>
<body >
	<div class="search-title">
		<h2>查看挂号设置</h2>
		<div class="description"></div>
	</div>
	<table cellpadding="0" cellspacing="1" class="grid" width="100%">
		<tr>
			<td align="right">工号:</td>
			<td>${requestScope.paiban.gno}</td>
		</tr>
		<tr>
			<td width="10%" align="right">宠物医生姓名:</td>
			<td>${requestScope.paiban.doctname}</td>
		</tr>
		<tr>
			<td align="right">日期:</td>
			<td><fmt:formatDate value="${requestScope.paiban.pbdate}"
					pattern="yyyy-MM-dd" /></td>
		</tr>
		<tr>
			<td width="10%" align="right">挂号人数（人）:</td>
			<td>${requestScope.paiban.maxcount}</td>
		</tr>
	</table>
</body>
</html>
