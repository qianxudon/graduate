package com.daowen.controller;


import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import com.daowen.entity.Doctor;
import com.daowen.service.DoctorService;
import com.daowen.util.JsonResult;

import jdk.nashorn.internal.scripts.JS;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import com.daowen.entity.Users;
import com.daowen.service.UsersService;
import com.daowen.ssm.simplecrud.SimpleController;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.HashMap;


@Controller
public class AdminUserController {

	@Autowired
	private UsersService usersService;
	@Autowired
	private DoctorService doctorSrv=null;
	@Autowired
	private HttpServletRequest request;


	@ResponseBody
	@PostMapping("/admin/login")
	public JsonResult login() {
		String usertype = request.getParameter("usertype");
		String username = request.getParameter("username");
		String password = request.getParameter("password");
		if (usertype != null && usertype.equals("1")) {
			return adminLogin(username,password);
		}
		if (usertype != null && usertype.equals("2")) {
			return doctorLogin(username,password);
		}
		return JsonResult.error(-2,"账户类型不对");

	}


	private JsonResult doctorLogin(String username ,String password) {


		Doctor u = doctorSrv.load(" where gno='" + username
				+ "' and password='" + password + "'");
		if (u == null) {
			return JsonResult.error(-1,"用户名不存在");
		}
		HttpSession session = request.getSession();
		session.setAttribute("doctor", u);
		return JsonResult.success(1,"登录成功");
	}


	private JsonResult adminLogin(String username ,String password) {

		HashMap<String,Object> map=new HashMap<>();
		map.put("username",username);
		Users u = usersService.loadPlus(map);
		if (u == null) {
			return JsonResult.error(-1,"用户名不存在");
		}

		if (password!=null&&!password.equals(u.getPassword())) {
			return JsonResult.error(-3,"用户名和密码不匹配");
		}
		HttpSession session = request.getSession();
		usersService.executeUpdate("update users set logtimes=logtimes+1 where id="+u.getId());
		session.setAttribute("users", u);
		return JsonResult.success(1,"登录成功");
	}

	@PostMapping("/adminuser/exit")
	@ResponseBody
	public JsonResult exit(){
		String usertype=request.getParameter("usertype");
		if(usertype!=null&&usertype.equals("1")) {
			if (request.getSession().getAttribute("users") != null) {
				System.out.println("系统退出");
				request.getSession().removeAttribute("users");
			}
		}

		if(usertype!=null&&usertype.equals("2")) {
			if (request.getSession().getAttribute("doctor") != null) {
				System.out.println("系统退出");
				request.getSession().removeAttribute("doctor");
			}
		}
		return  JsonResult.success(1,"退出成功");
	}



}

