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
import org.springframework.web.bind.annotation.RestController;

//##{{import}}
@Controller
public class KeshiController extends SimpleController {

    @Autowired
    private KeshiService keshiSrv = null;


    //
    @ResponseBody
    @PostMapping("/admin/keshi/save")
    public JsonResult save() {

        String name = request.getParameter("name");

        String logo = request.getParameter("logo");

        String des = request.getParameter("des");

        String important = request.getParameter("important");

        SimpleDateFormat sdfkeshi = new SimpleDateFormat("yyyy-MM-dd");
        Keshi keshi = new Keshi();


        keshi.setName(name == null ? "" : name);


        keshi.setLogo(logo == null ? "" : logo);


        keshi.setDes(des == null ? "" : des);


        keshi.setImportant(important == null ? 0 : new Integer(important));


        //end forEach

        Boolean validateresult = keshiSrv.isExist("  where  name='" + name + "'");
        if (validateresult)
            return JsonResult.error(-1, "已存在的记录");

        keshiSrv.save(keshi);
        return JsonResult.success(1, "成功", keshi);
    }

    @ResponseBody
    @PostMapping("/admin/keshi/update")
    public JsonResult update() {

        String id = request.getParameter("id");
        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Keshi keshi = keshiSrv.load("where id=" + id);
        if (keshi == null)
            return JsonResult.error(-2, "非法数据");

        String name = request.getParameter("name");

        String logo = request.getParameter("logo");

        String des = request.getParameter("des");

        String important = request.getParameter("important");

        SimpleDateFormat sdfkeshi = new SimpleDateFormat("yyyy-MM-dd");


        keshi.setName(name == null ? "" : name);


        keshi.setLogo(logo == null ? "" : logo);


        keshi.setDes(des == null ? "" : des);


        keshi.setImportant(important == null ? 0 : new Integer(important));


        keshiSrv.update(keshi);
        return JsonResult.success(1, "成功", keshi);

    }

    @ResponseBody
    @PostMapping("/admin/keshi/delete")
    public JsonResult delete() {
        String[] ids = request.getParameterValues("ids");
        if (ids == null)
            return JsonResult.error(-1, "ids不能为空");
        String spliter = ",";
        String where = " where id  in(" + join(spliter, ids) + ")";
        keshiSrv.delete(where);
        return JsonResult.success(1, "不能为空");
    }

    @ResponseBody
    @RequestMapping("/admin/keshi/load")
    public JsonResult load() {
        String id = request.getParameter("id");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Keshi keshi = keshiSrv.loadPlus(new Integer(id));
        if (keshi == null)
            return JsonResult.error(-2, "非法数据");
        return JsonResult.success(1, "成功", keshi);

    }

    @ResponseBody
    @RequestMapping("/admin/keshi/info")
    public JsonResult info() {
        String id = request.getParameter("id");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Keshi keshi = keshiSrv.loadPlus(new Integer(id));
        if (keshi == null)
            return JsonResult.error(-2, "非法数据");
        return JsonResult.success(1, "成功", keshi);

    }

    @ResponseBody
    @PostMapping("/admin/keshi/picklist")
    public JsonResult picklist() {

        HashMap<String, Object> map = new HashMap<>();
        String ispaged = request.getParameter("ispaged");

        String name = request.getParameter("name");
        if (name != null)
            map.put("name", name);

        List<Keshi> listKeshi = keshiSrv.getEntityPlus(map);
        JSONArray jsonArray = new JSONArray();
        if (listKeshi != null)
            listKeshi.forEach(c -> {
                JSONObject jsonObject = new JSONObject();
                jsonObject.put("value", c.getId());
                //  jsonObject.put("label",c.getName());
                //  jsonObject.put("text",c.getName());
                jsonArray.add(jsonObject);
            });
        return JsonResult.success(1, "获取成功", jsonArray);
    }

    @ResponseBody
    @PostMapping("/admin/keshi/list")
    public JsonResult list() {

        HashMap<String, Object> map = new HashMap<>();
        String ispaged = request.getParameter("ispaged");

        String name = request.getParameter("name");
        if (name != null)
            map.put("name", name);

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
        if (!"-1".equals(ispaged)) {
            PageHelper.startPage(pageindex, pagesize);
            List<Keshi> listKeshi = keshiSrv.getEntityPlus(map);
            PageInfo<Keshi> pageInfo = new PageInfo<Keshi>(listKeshi);
            return JsonResult.success(1, "成功", pageInfo);
        }
        return JsonResult.success(1, "获取成功", keshiSrv.getEntityPlus(map));


    }

    //##{{methods}}


}
