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
public class DoctorController extends SimpleController {

    @Autowired
    private DoctorService doctorSrv = null;


    //
    @ResponseBody
    @PostMapping("/admin/doctor/save")
    public JsonResult save() {

        String gno = request.getParameter("gno");

        String name = request.getParameter("name");

        String sex = request.getParameter("sex");

        String mobile = request.getParameter("mobile");

        String photo = request.getParameter("photo");

        String ksid = request.getParameter("ksid");

        String password = request.getParameter("password");

        String zhicheng = request.getParameter("zhicheng");

        String rzdate = request.getParameter("rzdate");

        String minzu = request.getParameter("minzu");

        String jiguan = request.getParameter("jiguan");

        String xueli = request.getParameter("xueli");
        String zcid=request.getParameter("zcid");

        String des = request.getParameter("des");

        SimpleDateFormat sdfdoctor = new SimpleDateFormat("yyyy-MM-dd");
        Doctor doctor = new Doctor();


        doctor.setGno(gno == null ? "" : gno);


        doctor.setName(name == null ? "" : name);


        doctor.setSex(sex == null ? "" : sex);


        doctor.setMobile(mobile == null ? "" : mobile);


        doctor.setPhoto(photo == null ? "" : photo);


        doctor.setKsid(ksid == null ? 0 : new Integer(ksid));


        doctor.setPassword(password == null ? "" : password);


        doctor.setZcid(zcid==null?1:Integer.parseInt(zcid));


        if (rzdate != null) {
            try {
                doctor.setRzdate(sdfdoctor.parse(rzdate));
            } catch (ParseException e) {
                e.printStackTrace();
            }
        } else {
            doctor.setRzdate(new Date());
        }


        doctor.setMinzu(minzu == null ? "" : minzu);


        doctor.setJiguan(jiguan == null ? "" : jiguan);


        doctor.setXueli(xueli == null ? "" : xueli);


        doctor.setDes(des == null ? "" : des);


        //end forEach

        Boolean validateresult = doctorSrv.isExist("  where  gno='" + gno + "'");
        if (validateresult)
            return JsonResult.error(-1, "已存在的记录");

        doctorSrv.save(doctor);
        return JsonResult.success(1, "成功", doctor);
    }

    @ResponseBody
    @PostMapping("/admin/doctor/update")
    public JsonResult update() {

        String id = request.getParameter("id");
        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Doctor doctor = doctorSrv.load("where id=" + id);
        if (doctor == null)
            return JsonResult.error(-2, "非法数据");

        String gno = request.getParameter("gno");

        String name = request.getParameter("name");

        String sex = request.getParameter("sex");

        String mobile = request.getParameter("mobile");

        String photo = request.getParameter("photo");

        String ksid = request.getParameter("ksid");

        String password = request.getParameter("password");

        String zhicheng = request.getParameter("zhicheng");

        String rzdate = request.getParameter("rzdate");

        String minzu = request.getParameter("minzu");

        String jiguan = request.getParameter("jiguan");

        String xueli = request.getParameter("xueli");
        String zcid = request.getParameter("zcid");

        String des = request.getParameter("des");

        SimpleDateFormat sdfdoctor = new SimpleDateFormat("yyyy-MM-dd");


        doctor.setGno(gno == null ? "" : gno);


        doctor.setName(name == null ? "" : name);


        doctor.setSex(sex == null ? "" : sex);


        doctor.setMobile(mobile == null ? "" : mobile);


        doctor.setPhoto(photo == null ? "" : photo);


        doctor.setKsid(ksid == null ? 0 : new Integer(ksid));


        if(password!=null)
            doctor.setPassword(password);



        doctor.setZcid(zcid==null?1:Integer.parseInt(zcid));



        if (rzdate != null) {
            try {
                doctor.setRzdate(sdfdoctor.parse(rzdate));
            } catch (ParseException e) {
                e.printStackTrace();
            }
        } else {
            doctor.setRzdate(new Date());
        }


        doctor.setMinzu(minzu == null ? "" : minzu);


        doctor.setJiguan(jiguan == null ? "" : jiguan);


        doctor.setXueli(xueli == null ? "" : xueli);


        doctor.setDes(des == null ? "" : des);


        doctorSrv.update(doctor);
        return JsonResult.success(1, "成功", doctor);

    }

    @ResponseBody
    @PostMapping("/admin/doctor/delete")
    public JsonResult delete() {
        String[] ids = request.getParameterValues("ids");
        if (ids == null)
            return JsonResult.error(-1, "ids不能为空");
        String spliter = ",";
        String where = " where id  in(" + join(spliter, ids) + ")";
        doctorSrv.delete(where);
        return JsonResult.success(1, "不能为空");
    }

    @ResponseBody
    @RequestMapping("/admin/doctor/load")
    public JsonResult load() {
        String id = request.getParameter("id");
        String xcx = request.getParameter("xcx");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Map map = new HashMap();
        map.put("id", id);
        if(xcx != null){
            map.put("xcx", xcx);
        }
        Doctor doctor = doctorSrv.loadPlus(Integer.valueOf(id));
        if (doctor == null)
            return JsonResult.error(-2, "非法数据");
        return JsonResult.success(1, "成功", doctor);

    }

//    @ResponseBody
//    @RequestMapping("/admin/doctor/info")
//    public JsonResult info() {
//        String id = request.getParameter("id");
//
//        if (id == null)
//            return JsonResult.error(-1, "ID不能为空");
//        Doctor doctor = doctorSrv.loadPlus(new Integer(id));
//        if (doctor == null)
//            return JsonResult.error(-2, "非法数据");
//        return JsonResult.success(1, "成功", doctor);
//
//    }


    @ResponseBody
    @RequestMapping("/admin/doctor/info")
    public JsonResult info() {
        String id = request.getParameter("id");
        String xcx = request.getParameter("xcx");
        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Map map = new HashMap();
        map.put("id", id);
        if(xcx != null){
            map.put("xcx", xcx);
        }
        Doctor doctor = doctorSrv.loadPlus(map);
        if (doctor == null)
            return JsonResult.error(-2, "非法数据");
        return JsonResult.success(1, "成功", doctor);

    }

//    @ResponseBody
//    @RequestMapping("/admin/doctor/info")
//    public JsonResult info() {
//        String id = request.getParameter("id");
//
//        if (id == null)
//            return JsonResult.error(-1, "ID不能为空");
//        Doctor doctor = doctorSrv.loadPlus(new Integer(id));
//        if (doctor == null)
//            return JsonResult.error(-2, "非法数据");
//        return JsonResult.success(1, "成功", doctor);
//
//    }

    @ResponseBody
    @PostMapping("/admin/doctor/modifypw")
    public JsonResult modifyPw() {
        String password1 = request.getParameter("password1");
        String repassword1 = request.getParameter("repassword1");

        String id = request.getParameter("id");
        if (id == null || id == "")
            return JsonResult.error(-1, "id不能为空");
        Doctor doctor = doctorSrv.load(new Integer(id));
        if (doctor == null)
            return JsonResult.error(-2, "数据不能为空");

        if (!doctor.getPassword().equals(password1))
            return JsonResult.error(-3, "原始密码不正确，不能修改");

        doctor.setPassword(repassword1);
        doctorSrv.update(doctor);
        request.getSession().setAttribute("doctor", doctor);
        return JsonResult.success(1, "成功");

    }




    @ResponseBody
    @PostMapping("/admin/doctor/list")
    public JsonResult list() {

        HashMap<String, Object> map = new HashMap<>();
        String ispaged = request.getParameter("ispaged");

        String gno = request.getParameter("gno");
        String ksid=request.getParameter("ksid");
        String name=request.getParameter("name");
        String xcx=request.getParameter("xcx");
        if (gno != null)
            map.put("gno", gno);
        if(name!=null)
            map.put("name",name);
        if(ksid!=null && !ksid.isEmpty() && !"0".equals(ksid))
            map.put("ksid",ksid);
        if(xcx!=null)
            map.put("xcx",xcx);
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
            List<Doctor> listDoctor = doctorSrv.getEntityPlus(map);
            PageInfo<Doctor> pageInfo = new PageInfo<Doctor>(listDoctor);
            return JsonResult.success(1, "成功", pageInfo);
        }
        return JsonResult.success(1, "获取成功", doctorSrv.getEntityPlus(map));


    }

    //##{{methods}}


}
