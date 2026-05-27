package com.daowen.controller;

import com.daowen.entity.Scheduling;
import com.daowen.service.SchedulingService;
import com.daowen.ssm.simplecrud.SimpleController;
import com.daowen.util.JsonResult;
import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.text.MessageFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

//##{{import}}
@Controller
public class SchedulingController extends SimpleController {

    @Autowired
    private SchedulingService schedulingSrv = null;


    //
    @ResponseBody
    @PostMapping("/admin/scheduling/batchpb")
    public JsonResult batchpb() {

        String str = request.getParameter("doctids");
        if (str == null)
            return JsonResult.error(-1, "doctids不能为空");
        String[] doctids = str.split(",");
        String zbdate = request.getParameter("zbdate");
        String maxcount = request.getParameter("maxcount");
        if (doctids == null)
            return JsonResult.error(-1, "doctids不能为空");
        SimpleDateFormat sdfscheduling = new SimpleDateFormat("yyyy-MM-dd");
        for (String doctid : doctids) {
            Scheduling scheduling = schedulingSrv.load(MessageFormat.format("  where  doctid={0} and zbdate=''{1}''  ", doctid, zbdate));
            if (scheduling == null) {
                scheduling = new Scheduling();
                scheduling.setDoctid(doctid == null ? 0 : new Integer(doctid));
                if (zbdate != null) {
                    try {
                        scheduling.setZbdate(sdfscheduling.parse(zbdate));
                    } catch (ParseException e) {
                        e.printStackTrace();
                    }
                }
                scheduling.setMaxcount(maxcount == null ? 0 : new Integer(maxcount));
                scheduling.setUsedcount(0);
                schedulingSrv.save(scheduling);
            } else {
                scheduling = new Scheduling();
                scheduling.setDoctid(doctid == null ? 0 : new Integer(doctid));
                if (zbdate != null) {
                    try {
                        scheduling.setZbdate(sdfscheduling.parse(zbdate));
                    } catch (ParseException e) {
                        e.printStackTrace();
                    }
                }
                scheduling.setMaxcount(maxcount == null ? 0 : new Integer(maxcount));
                scheduling.setUsedcount(0);
                schedulingSrv.update(scheduling);
            }

        }
        return JsonResult.success(1, "成功");
    }

    @ResponseBody
    @PostMapping("/admin/scheduling/save")
    public JsonResult save() {

        String doctid = request.getParameter("doctid");

        String zbdate = request.getParameter("zbdate");

        String maxcount = request.getParameter("maxcount");

        SimpleDateFormat sdfscheduling = new SimpleDateFormat("yyyy-MM-dd");
        Scheduling scheduling = new Scheduling();
        scheduling.setDoctid(doctid == null ? 0 : new Integer(doctid));
        if (zbdate != null) {
            try {
                scheduling.setZbdate(sdfscheduling.parse(zbdate));
            } catch (ParseException e) {
                e.printStackTrace();
            }
        } else {
            scheduling.setZbdate(new Date());
        }
        scheduling.setMaxcount(maxcount == null ? 0 : new Integer(maxcount));
        scheduling.setUsedcount(0);
        //end forEach
        Boolean validateresult = schedulingSrv.isExist(MessageFormat.format("  where  doctid={0} and zbdate=''{1}''  ", doctid, zbdate));
        if (validateresult)
            return JsonResult.error(-1, "已存在的记录");

        schedulingSrv.save(scheduling);
        return JsonResult.success(1, "成功", scheduling);
    }

    @ResponseBody
    @PostMapping("/admin/scheduling/update")
    public JsonResult update() {

        String id = request.getParameter("id");
        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Scheduling scheduling = schedulingSrv.load("where id=" + id);
        if (scheduling == null)
            return JsonResult.error(-2, "非法数据");

        String doctid = request.getParameter("doctid");
        String zbdate = request.getParameter("zbdate");
        String maxcount = request.getParameter("maxcount");
        SimpleDateFormat sdfscheduling = new SimpleDateFormat("yyyy-MM-dd");
        scheduling.setDoctid(doctid == null ? 0 : new Integer(doctid));
        if (zbdate != null) {
            try {
                scheduling.setZbdate(sdfscheduling.parse(zbdate));
            } catch (ParseException e) {
                e.printStackTrace();
            }
        } else {
            scheduling.setZbdate(new Date());
        }
        scheduling.setMaxcount(maxcount == null ? 0 : new Integer(maxcount));
        schedulingSrv.update(scheduling);
        return JsonResult.success(1, "成功", scheduling);

    }

    @ResponseBody
    @PostMapping("/admin/scheduling/delete")
    public JsonResult delete() {
        String[] ids = request.getParameterValues("ids");
        if (ids == null)
            return JsonResult.error(-1, "ids不能为空");
        String spliter = ",";
        String where = " where id  in(" + join(spliter, ids) + ")";
        schedulingSrv.delete(where);
        return JsonResult.success(1, "不能为空");
    }

    @ResponseBody
    @RequestMapping("/admin/scheduling/load")
    public JsonResult load() {
        String id = request.getParameter("id");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Scheduling scheduling = schedulingSrv.loadPlus(new Integer(id));
        if (scheduling == null)
            return JsonResult.error(-2, "非法数据");
        return JsonResult.success(1, "成功", scheduling);

    }

    @ResponseBody
    @RequestMapping("/admin/scheduling/info")
    public JsonResult info() {
        String id = request.getParameter("id");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Scheduling scheduling = schedulingSrv.loadPlus(new Integer(id));
        if (scheduling == null)
            return JsonResult.error(-2, "非法数据");
        return JsonResult.success(1, "成功", scheduling);

    }


    @ResponseBody
    @PostMapping("/admin/scheduling/list")
    public JsonResult list() {

        HashMap<String, Object> map = new HashMap<>();
        String ispaged = request.getParameter("ispaged");

        String doctid = request.getParameter("doctid");
        String zbdate = request.getParameter("zbdate");
        String ksid = request.getParameter("ksid");
        String zbmonth = request.getParameter("zbmonth");

        if (doctid != null)
            map.put("doctid", doctid);
        if (zbdate != null)
            map.put("zbdate", zbdate);
        if (ksid != null)
            map.put("ksid", ksid);
        if(zbmonth!=null)
            map.put("zbmonth",zbmonth);

        map.put("order"," order by zbdate desc");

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
            List<Scheduling> listScheduling = schedulingSrv.getEntityPlus(map);
            PageInfo<Scheduling> pageInfo = new PageInfo<Scheduling>(listScheduling);
            return JsonResult.success(1, "成功", pageInfo);
        }
        return JsonResult.success(1, "获取成功", schedulingSrv.getEntityPlus(map));


    }

    //##{{methods}}


}
