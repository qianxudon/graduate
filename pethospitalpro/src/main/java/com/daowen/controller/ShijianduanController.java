package com.daowen.controller;

import com.daowen.entity.Shijianduan;
import com.daowen.service.ShijianduanService;
import com.daowen.ssm.simplecrud.SimpleController;
import com.daowen.util.JsonResult;
import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

//##{{import}}
@RestController
public class ShijianduanController extends SimpleController {

    @Autowired
    private ShijianduanService shijianduanSrv = null;


    //
    @PostMapping("/admin/shijianduan/save")
    public JsonResult save() {



        String begtime = request.getParameter("begtime");

        String endtime = request.getParameter("endtime");
        String shichang=request.getParameter("shichang");

        SimpleDateFormat sdfshijianduan = new SimpleDateFormat("HH:mm");
        Shijianduan shijianduan = new Shijianduan();
        shijianduan.setName(begtime+"--"+endtime);
        if (begtime != null) {
            try {
                shijianduan.setBegtime(sdfshijianduan.parse(begtime));
            } catch (ParseException e) {
                e.printStackTrace();
            }
        } else {
            shijianduan.setBegtime(new Date());
        }
        if (endtime != null) {
            try {
                shijianduan.setEndtime(sdfshijianduan.parse(endtime));
            } catch (ParseException e) {
                e.printStackTrace();
            }
        } else {
            shijianduan.setEndtime(new Date());
        }
        //end forEach
        Boolean validateresult = shijianduanSrv.isExist("  where  name='" + shijianduan.getName() + "'");
        if (validateresult)
            return JsonResult.error(-1, "已存在的记录");
        shijianduan.setShichang(shichang==null?0: Double.parseDouble(shichang));
        shijianduanSrv.save(shijianduan);
        return JsonResult.success(1, "成功", shijianduan);
    }

    @PostMapping("/admin/shijianduan/update")
    public JsonResult update() {

        String id = request.getParameter("id");
        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Shijianduan shijianduan = shijianduanSrv.load("where id=" + id);
        if (shijianduan == null)
            return JsonResult.error(-2, "非法数据");



        String begtime = request.getParameter("begtime");

        String endtime = request.getParameter("endtime");
        String shichang = request.getParameter("shichang");

        SimpleDateFormat sdfshijianduan = new SimpleDateFormat("HH:mm");
        shijianduan.setName(begtime+"--"+endtime);
        if (begtime != null) {
            try {
                shijianduan.setBegtime(sdfshijianduan.parse(begtime));
            } catch (ParseException e) {
                e.printStackTrace();
            }
        } else {
            shijianduan.setBegtime(new Date());
        }
        if (endtime != null) {
            try {
                shijianduan.setEndtime(sdfshijianduan.parse(endtime));
            } catch (ParseException e) {
                e.printStackTrace();
            }
        } else {
            shijianduan.setEndtime(new Date());
        }
        shijianduan.setShichang(shichang==null?0: Double.parseDouble(shichang));
        shijianduanSrv.update(shijianduan);
        return JsonResult.success(1, "成功", shijianduan);

    }

    @PostMapping("/admin/shijianduan/delete")
    public JsonResult delete() {
        String[] ids = request.getParameterValues("ids");
        if (ids == null)
            return JsonResult.error(-1, "ids不能为空");
        String spliter = ",";
        String where = " where id  in(" + join(spliter, ids) + ")";
        shijianduanSrv.delete(where);
        return JsonResult.success(1, "不能为空");
    }

    @RequestMapping("/admin/shijianduan/load")
    public JsonResult load() {
        String id = request.getParameter("id");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Shijianduan shijianduan = shijianduanSrv.loadPlus(new Integer(id));
        if (shijianduan == null)
            return JsonResult.error(-2, "非法数据");
        return JsonResult.success(1, "成功", shijianduan);

    }

    @RequestMapping("/admin/shijianduan/info")
    public JsonResult info() {
        String id = request.getParameter("id");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Shijianduan shijianduan = shijianduanSrv.loadPlus(new Integer(id));
        if (shijianduan == null)
            return JsonResult.error(-2, "非法数据");
        return JsonResult.success(1, "成功", shijianduan);

    }

    @PostMapping("/admin/shijianduan/list")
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
            List<Shijianduan> listShijianduan = shijianduanSrv.getEntityPlus(map);
            PageInfo<Shijianduan> pageInfo = new PageInfo<Shijianduan>(listShijianduan);
            return JsonResult.success(1, "成功", pageInfo);
        }
        return JsonResult.success(1, "获取成功", shijianduanSrv.getEntityPlus(map));


    }

    //##{{methods}}


}
