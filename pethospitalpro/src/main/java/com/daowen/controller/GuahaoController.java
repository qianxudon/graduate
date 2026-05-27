package com.daowen.controller;

import java.beans.Transient;
import java.text.SimpleDateFormat;
import java.util.*;

import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.daowen.util.JsonResult;
import com.daowen.util.SequenceUtil;
import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;

import java.text.ParseException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import com.daowen.entity.*;
import com.daowen.service.*;
import com.daowen.ssm.simplecrud.SimpleController;
import org.springframework.web.bind.annotation.ResponseBody;

//##{{import}}
@Controller
public class GuahaoController extends SimpleController {

    @Autowired
    private GuahaoService guahaoSrv = null;

    @Autowired
    private SchedulingService schedulingSrv = null;

    @Autowired
    private HuiyuanService huiyuanSrv=null;

    @Transactional
    @ResponseBody
    @PostMapping("/admin/guahao/payment")
    public JsonResult payment(){
        String id=request.getParameter("id");
        String paypwd=request.getParameter("paypwd");
        if(id==null)
            return JsonResult.error(-1,"id不能为空");
        if(paypwd==null)
            return JsonResult.error(-8,"请输入支付密码");
        Guahao order = guahaoSrv.loadPlus(new Integer(id));
        if(order==null)
            return JsonResult.error(-2,"数据非法");
        Huiyuan huiyuan = huiyuanSrv.loadPlus(order.getHyid());
        if(huiyuan==null)
            return JsonResult.error(-3,"没找到用户数据");

        if(!paypwd.equals(huiyuan.getPassword()))
            return JsonResult.error(-9,"支付密码不正确");

        if(huiyuan.getYue()<order.getFee())
            return JsonResult.error(-4,"账户余额不足");

        String zbid = order.getZbid();
        if (zbid != null && !zbid.trim().isEmpty()) {
            Scheduling scheduling = schedulingSrv.loadPlus(Integer.valueOf(zbid));
            if (scheduling != null && scheduling.getMaxcount() <= scheduling.getUsedcount()) {
                return JsonResult.error(-5, "预约人数已满无法预约");
            }
        }

        huiyuan.setYue(huiyuan.getYue()-order.getFee());
        huiyuanSrv.update(huiyuan);
        order.setState(2);
        guahaoSrv.update(order);

        if (zbid != null && !zbid.trim().isEmpty()) {
            Scheduling scheduling = schedulingSrv.loadPlus(Integer.valueOf(zbid));
            if (scheduling != null) {
                scheduling.setUsedcount(scheduling.getUsedcount() + 1);
                schedulingSrv.update(scheduling);
            }
        }
        return JsonResult.success(1, "支付成功");


    }
    @ResponseBody
    @RequestMapping("/admin/guahao/cancel")
    public JsonResult cancel() {
        String id = request.getParameter("id");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Guahao guahao = guahaoSrv.loadPlus(new Integer(id));
        if (guahao == null)
            return JsonResult.error(-2, "非法数据");
        //关闭病历
        guahao.setState(8);
        guahaoSrv.update(guahao);
        return JsonResult.success(1, "成功", guahao);

    }

    @ResponseBody
    @RequestMapping("/admin/guahao/jiuzhen")
    public JsonResult jiuzhen() {
        String id = request.getParameter("id");
        String jzdes=request.getParameter("jzdes");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Guahao guahao = guahaoSrv.loadPlus(new Integer(id));
        if (guahao == null)
            return JsonResult.error(-2, "非法数据");

        guahao.setState(3);
        guahao.setJzdes(jzdes==null?"":jzdes);
        guahaoSrv.update(guahao);
        return JsonResult.success(1, "成功", guahao);

    }
    //
    @ResponseBody
    @PostMapping("/admin/guahao/save")
    public JsonResult save() {

        String ddno = request.getParameter("ddno");

        String doctorid = request.getParameter("doctorid");

        String ksid = request.getParameter("ksid");

        String yydate = request.getParameter("yydate");


        String sjdid = request.getParameter("sjdid");

        String fee = request.getParameter("fee");
        String zbid = request.getParameter("zbid");

        String createtime = request.getParameter("createtime");

        String des = request.getParameter("des");

        String hyid = request.getParameter("hyid");

        Guahao guahao = new Guahao();


        guahao.setDdno(SequenceUtil.buildSequence("G"));


        guahao.setDoctorid(doctorid == null || doctorid.isEmpty() ? 0 : new Integer(doctorid));
        guahao.setSjdid(sjdid == null || sjdid.isEmpty() ? 0 : new Integer(sjdid));
        if (zbid != null && !zbid.trim().isEmpty() && !"null".equalsIgnoreCase(zbid) && !"undefined".equalsIgnoreCase(zbid)) {
            guahao.setZbid(zbid.trim());
        }


        guahao.setKsid(ksid == null || ksid.isEmpty() ? 0 : new Integer(ksid));


        guahao.setYydate(parseYydate(yydate));


        guahao.setState(1);


        guahao.setFee(fee == null ? 0 : new Double(fee));



        guahao.setCreatetime(new Date());



        guahao.setDes(des == null ? "" : des);
        guahao.setJzdes("");


        if (hyid == null || hyid.isEmpty()) {
            return JsonResult.error(-3, "请先登录后再预约");
        }
        guahao.setHyid(new Integer(hyid));

        if (guahao.getDoctorid() <= 0) {
            return JsonResult.error(-4, "宠物医生信息无效");
        }
        if (guahao.getSjdid() <= 0) {
            return JsonResult.error(-5, "请选择预约时间段");
        }

        //end forEach

        Boolean validateresult = guahaoSrv.isExist("  where  ddno='" + guahao.getDdno() + "'");
        if (validateresult)
            return JsonResult.error(-1, "已存在的记录");

        guahaoSrv.save(guahao);
        Guahao saved = guahaoSrv.load("where ddno='" + guahao.getDdno() + "'");
        if (saved != null) {
            guahao = saved;
        }
        return JsonResult.success(1, "成功", guahao);
    }

    private Date parseYydate(String yydate) {
        if (yydate == null || yydate.trim().isEmpty()) {
            return new Date();
        }
        String[] patterns = {"yyyy-MM-dd HH:mm:ss", "yyyy-MM-dd HH:mm", "yyyy-MM-dd"};
        for (String pattern : patterns) {
            try {
                return new SimpleDateFormat(pattern).parse(yydate.trim());
            } catch (ParseException ignored) {
            }
        }
        return new Date();
    }



    @ResponseBody
    @PostMapping("/admin/guahao/delete")
    public JsonResult delete() {
        String[] ids = request.getParameterValues("ids");
        if (ids == null)
            return JsonResult.error(-1, "ids不能为空");
        String spliter = ",";
        String where = " where id  in(" + join(spliter, ids) + ")";
        guahaoSrv.delete(where);
        return JsonResult.success(1, "不能为空");
    }

    @ResponseBody
    @RequestMapping("/admin/guahao/load")
    public JsonResult load() {
        String id = request.getParameter("id");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Guahao guahao = guahaoSrv.loadPlus(new Integer(id));
        if (guahao == null)
            return JsonResult.error(-2, "非法数据");
        return JsonResult.success(1, "成功", guahao);

    }

    @ResponseBody
    @RequestMapping("/admin/guahao/info")
    public JsonResult info() {
        String id = request.getParameter("id");

        if (id == null)
            return JsonResult.error(-1, "ID不能为空");
        Guahao guahao = guahaoSrv.loadPlus(new Integer(id));
        if (guahao == null)
            return JsonResult.error(-2, "非法数据");
        return JsonResult.success(1, "成功", guahao);

    }


    @ResponseBody
    @PostMapping("/admin/guahao/list")
    public JsonResult list() {

        HashMap<String, Object> map = new HashMap<>();
        String ispaged = request.getParameter("ispaged");

        String ddno = request.getParameter("ddno");
        String hyid = request.getParameter("hyid");
        String doctorid = request.getParameter("doctorid");
        String state = request.getParameter("state");
        if (ddno != null)
            map.put("ddno", ddno);
        if(doctorid!=null && !doctorid.isEmpty())
            map.put("doctorid", Integer.valueOf(doctorid));
        if(hyid!=null && !hyid.isEmpty())
            map.put("hyid", Integer.valueOf(hyid));
        if(state!=null)
            map.put("state",state);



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
            List<Guahao> listGuahao = guahaoSrv.getEntityPlus(map);
            PageInfo<Guahao> pageInfo = new PageInfo<Guahao>(listGuahao);
            return JsonResult.success(1, "成功", pageInfo);
        }
        return JsonResult.success(1, "获取成功", guahaoSrv.getEntityPlus(map));


    }

    //##{{methods}}


}
