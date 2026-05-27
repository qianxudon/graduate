package com.daowen.controller;

import java.util.List;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import com.daowen.entity.*;
import com.daowen.service.*;
import com.daowen.ssm.simplecrud.SimpleController;
import com.daowen.webcontrol.PagerMetal;

/**************************
 *
 * 排班控制
 *
 */
@Controller
public class PaibanController extends SimpleController {
    @Autowired
    private PaibanService paibanSrv = null;
    @Autowired
    private DoctorService doctorSrv = null;

    @Override
    @RequestMapping("/admin/paibanmanager.do")
    public void mapping(HttpServletRequest request, HttpServletResponse response) {
        mappingMethod(request, response);
    }

    /********************************************************
     ******************信息注销监听支持*****************************
     *********************************************************/
    public void delete() {
        String[] ids = request.getParameterValues("ids");
        if (ids == null)
            return;
        String spliter = ",";
        String SQL = " where id in(" + join(spliter, ids)
                + ")";
        System.out.println("sql=" + SQL);
        paibanSrv.delete(SQL);
    }

    /*************************************************************
     ****************保存动作监听支持******************************
     **************************************************************/
    public void save() {
        String forwardurl = request.getParameter("forwardurl");
        //验证错误url
        String errorurl = request.getParameter("errorurl");
        String gno = request.getParameter("gno");
        String doctname = request.getParameter("doctname");
        String pbdate = request.getParameter("pbdate");
        String maxcount = request.getParameter("maxcount");
        SimpleDateFormat sdfpaiban = new SimpleDateFormat("yyyy-MM-dd");
        Paiban paiban = new Paiban();
        paiban.setGno(gno == null ? "" : gno);
        paiban.setDoctname(doctname == null ? "" : doctname);
        if (pbdate != null) {
            try {
                paiban.setPbdate(sdfpaiban.parse(pbdate));
            } catch (ParseException e) {
                e.printStackTrace();
            }
        } else {
            paiban.setPbdate(new Date());
        }
        paiban.setMaxcount(maxcount == null ? 0 : new Integer(maxcount));
        paibanSrv.save(paiban);
        if (forwardurl == null) {
            forwardurl = "/admin/paibanmanager.do?actiontype=get";
        }
        redirect(forwardurl);
    }

    /******************************************************
     ***********************更新内部支持*********************
     *******************************************************/
    public void update() {
        String forwardurl = request.getParameter("forwardurl");
        String id = request.getParameter("id");
        if (id == null)
            return;
        Paiban paiban = paibanSrv.load(new Integer(id));
        if (paiban == null)
            return;
        String gno = request.getParameter("gno");
        String doctname = request.getParameter("doctname");
        String pbdate = request.getParameter("pbdate");
        String maxcount = request.getParameter("maxcount");
        SimpleDateFormat sdfpaiban = new SimpleDateFormat("yyyy-MM-dd");
        paiban.setGno(gno);
        paiban.setDoctname(doctname);
        if (pbdate != null) {
            try {
                paiban.setPbdate(sdfpaiban.parse(pbdate));
            } catch (ParseException e) {
                e.printStackTrace();
            }
        }
        paiban.setMaxcount(maxcount == null ? 0 : new Integer(maxcount));
        paibanSrv.update(paiban);
        if (forwardurl == null) {
            forwardurl = "/admin/paibanmanager.do?actiontype=get";
        }
        redirect(forwardurl);
    }

    /******************************************************
     ***********************加载内部支持*********************
     *******************************************************/
    public void load() {
        //
        String id = request.getParameter("id");
        String actiontype = "save";
        dispatchParams(request, response);
        if (id != null) {
            Paiban paiban = paibanSrv.load("where id=" + id);
            if (paiban != null) {
                request.setAttribute("paiban", paiban);
            }
            actiontype = "update";
            request.setAttribute("id", id);
        }
        request.setAttribute("actiontype", actiontype);
        List<Object> gno_datasource = doctorSrv.getEntity("");
        request.setAttribute("gno_datasource", gno_datasource);
        String forwardurl = request.getParameter("forwardurl");
        System.out.println("forwardurl=" + forwardurl);
        if (forwardurl == null) {
            forwardurl = "/admin/paibanadd.jsp";
        }
        forward(forwardurl);
    }

    /******************************************************
     ***********************数据绑定内部支持*********************
     *******************************************************/
    public void get() {
        String filter = "where 1=1 ";
        String gno = request.getParameter("gno");
        if (gno != null)
            filter += "  and gno like '%" + gno + "%'  ";
        //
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
        List<Paiban> listpaiban = paibanSrv.getPageEntitys(filter, pageindex, pagesize);
        int recordscount = paibanSrv.getRecordCount(filter == null ? "" : filter);
        request.setAttribute("listpaiban", listpaiban);
        PagerMetal pm = new PagerMetal(recordscount);
        //设置尺寸
        pm.setPagesize(pagesize);
        //设置当前显示页
        pm.setCurpageindex(pageindex);
        // 设置分页信息
        request.setAttribute("pagermetal", pm);
        //分发请求参数
        dispatchParams(request, response);
        String forwardurl = request.getParameter("forwardurl");
        System.out.println("forwardurl=" + forwardurl);
        if (forwardurl == null) {
            forwardurl = "/admin/paibanmanager.jsp";
        }
        forward(forwardurl);
    }
}
