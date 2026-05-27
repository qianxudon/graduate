package com.daowen.controller;

import java.text.SimpleDateFormat;
import java.util.*;

import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.daowen.util.JsonResult;
import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;

import java.text.ParseException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import com.daowen.entity.*;
import com.daowen.service.*;
import com.daowen.ssm.simplecrud.SimpleController;
import org.springframework.web.bind.annotation.ResponseBody;

//##{{import}}
@Controller
public  class    ProlevelController extends SimpleController{
  
       @Autowired
	private ProlevelService  prolevelSrv = null;

	
         //
        @ResponseBody
       @PostMapping("/admin/prolevel/save")
	public  JsonResult  save(){
	    
		 String name=request.getParameter("name");
             
		 String price=request.getParameter("price");
             
	       SimpleDateFormat  sdfprolevel=new SimpleDateFormat("yyyy-MM-dd");
             Prolevel prolevel=new Prolevel();
	      
		              
				      prolevel.setName(name==null?"":name);
				
				
				
				
             
		              
				
				
				      prolevel.setPrice(price==null?0:new Double(price));
				
				
             //end forEach
              
                    Boolean validateresult=prolevelSrv.isExist( "  where  name='"+name+"'" );
		     if(validateresult)
		        return JsonResult.error(-1,"已存在的记录");
              
		  prolevelSrv.save(prolevel);
		  return  JsonResult.success(1,"成功",prolevel);
	}
	@ResponseBody
	@PostMapping("/admin/prolevel/update")
	public  JsonResult  update(){
	    
		String id=request.getParameter("id");
		if(id==null)
			   return JsonResult.error(-1,"ID不能为空");
		Prolevel  prolevel=prolevelSrv.load("where id="+id);
		if(prolevel==null)
			 return JsonResult.error(-2,"非法数据");
               
		     String name=request.getParameter("name");
              
		     String price=request.getParameter("price");
              
	       SimpleDateFormat  sdfprolevel=new SimpleDateFormat("yyyy-MM-dd");
	     
		              
				      prolevel.setName(name==null?"":name);
				
				
				
				
		
		              
				
				
				      prolevel.setPrice(price==null?0:new Double(price));
				
				
		
		prolevelSrv.update(prolevel);
		  return  JsonResult.success(1,"成功",prolevel);
		
	}
	@ResponseBody
	@PostMapping("/admin/prolevel/delete")
	public  JsonResult  delete(){
	        String[] ids = request.getParameterValues("ids");
		if (ids == null)
			return JsonResult.error(-1,"ids不能为空");
		String spliter = ",";
		String where = " where id  in(" + join(spliter, ids)+ ")";
		prolevelSrv.delete(where);
		return  JsonResult.success(1,"不能为空");
	}
	@ResponseBody
	@RequestMapping("/admin/prolevel/load")
	public  JsonResult  load(){
	            String id=request.getParameter("id");
		
		    if(id==null) 
		           return JsonResult.error(-1,"ID不能为空");
		     Prolevel  prolevel=prolevelSrv.loadPlus(new Integer(id));
		     if(prolevel==null) 
			 return JsonResult.error(-2,"非法数据");
		     return  JsonResult.success(1,"成功",prolevel);
		 
	}
	@ResponseBody
	@RequestMapping("/admin/prolevel/info")
	public  JsonResult  info(){
	            String id=request.getParameter("id");
		
		    if(id==null) 
		           return JsonResult.error(-1,"ID不能为空");
		     Prolevel  prolevel=prolevelSrv.loadPlus(new Integer(id));
		     if(prolevel==null) 
			 return JsonResult.error(-2,"非法数据");
		     return  JsonResult.success(1,"成功",prolevel);
		 
	}
	@ResponseBody
	@PostMapping("/admin/prolevel/picklist")
	public  JsonResult  picklist(){
	     
	      HashMap<String,Object>  map=new HashMap<>();
	       String ispaged=request.getParameter("ispaged");
	      
	              String name=request.getParameter("name");
	               if(name!=null)
	                  map.put("name",name);
	      
	      List<Prolevel> listProlevel = prolevelSrv.getEntityPlus(map);
	       JSONArray jsonArray=new JSONArray();
	            if(listProlevel!=null)
	                listProlevel.forEach(c->{
	                JSONObject jsonObject=new JSONObject();
	                jsonObject.put("value",c.getId());
	              //  jsonObject.put("label",c.getName());
	              //  jsonObject.put("text",c.getName());
	                jsonArray.add(jsonObject);
	            });
	         return JsonResult.success(1,"获取成功",jsonArray);
	}
	@ResponseBody
	@PostMapping("/admin/prolevel/list")
	public  JsonResult  list(){
	     
	      HashMap<String,Object>  map=new HashMap<>();
	       String ispaged=request.getParameter("ispaged");
	      
	              String name=request.getParameter("name");
	               if(name!=null)
	                  map.put("name",name);
	      
	       int pageindex = 1;
		int pagesize = 10;
		// 获取当前分页
		String currentpageindex = request.getParameter("currentpageindex");
		// 当前页面尺寸
		String currentpagesize = request.getParameter("pagesize");
		// 设置当前页
		if (currentpageindex != null)
			pageindex = new Integer(currentpageindex);
		// 设置当前页尺寸
		if (currentpagesize != null)
			pagesize = new Integer(currentpagesize);
		if(!"-1".equals(ispaged)) {	
	                 PageHelper.startPage(pageindex,pagesize);
			List<Prolevel> listProlevel = prolevelSrv.getEntityPlus(map);
			PageInfo<Prolevel> pageInfo=new PageInfo<Prolevel>(listProlevel);
			return JsonResult.success(1,"成功",pageInfo);
		}
		 return JsonResult.success(1,"获取成功", prolevelSrv.getEntityPlus(map));

	   
          }
	
	//##{{methods}}


}
