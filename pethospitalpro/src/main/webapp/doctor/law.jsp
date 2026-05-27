<%@ page import="com.daowen.util.*" %>
<%@ page import="com.daowen.entity.*" %>
<%@ page import="com.daowen.service.*" %>
<%@ page import="java.util.*" %>
<%@ page import="java.text.*" %>

<%
      Object tem_doc=  request.getSession().getAttribute("doctor");
      if(tem_doc==null)
          response.sendRedirect(request.getContextPath()+"/admin/login.jsp");
%>
