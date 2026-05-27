package com.daowen.controller;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.UnsupportedEncodingException;
import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.List;
import java.util.HashMap;
import java.util.Date;
import com.daowen.entity.Guahao;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.alibaba.fastjson.JSONObject;

import com.daowen.entity.Huiyuan;
import com.daowen.entity.Orderitem;
import com.daowen.entity.Shorder;
import com.daowen.service.*;
import com.daowen.util.JsonResult;
import com.daowen.util.StringUtil;
import com.daowen.vo.CreateOrderDTO;
import com.daowen.vo.OrderDTO;
import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import com.daowen.ssm.simplecrud.SimpleController;
import com.daowen.webcontrol.PagerMetal;
import org.springframework.web.bind.annotation.ResponseBody;

/**************************
 *
 * 病历控制
 *
 */
@Controller
public class ShorderController extends SimpleController {
    @Autowired
    private ShorderService shorderSrv = null;
    @Autowired
    private GuahaoService guahaoSrv=null;

    @Autowired
    private OrderitemService orderitemSrv=null;

    @Autowired
    private HuiyuanService huiyuanSrv=null;

    @Autowired
    private ShangpinService shangpinSrv=null;



    @ResponseBody
    @PostMapping("/admin/shorder/payment")
    public JsonResult payment(){
        String id=request.getParameter("id");
        String paystyle=request.getParameter("paystyle");
        String paypwd=request.getParameter("paypwd");
        if(paypwd==null||paypwd.equals("")){
            return JsonResult.error(-1,"请输入支付密码");
        }
        if(id==null||paypwd.equals(""))
            return JsonResult.error(-2,"病历编号异常");
        if(!StringUtil.isNumeric(id))
            return JsonResult.error(-3,"病历编号异常");

        Shorder order=shorderSrv.load("where id="+id);
        if(order==null)
            return JsonResult.error(-4,"病历号不存在");
        Huiyuan huiyuan= huiyuanSrv.load("where id="+order.getPurchaser());
        if(huiyuan==null)
            return JsonResult.error(-5,"账户信息异常");

        if(!paypwd.equals(huiyuan.getPassword()))
            return JsonResult.error(-6,"支付密码不正确");

        int count= huiyuanSrv.deduct(order.getPurchaser(),order.getTotalfee());
        if(count<=0)
            return JsonResult.error(-7,"账户余额不足");

        Boolean res=shorderSrv.changeToPayed(order.getId());
        if(!res)
            return JsonResult.error(-8,"系统异常");

        return JsonResult.success(1,"付款成功");


    }



    @ResponseBody
    @PostMapping("/admin/shorder/delete")
    public JsonResult delete() {
        String[] ids = request.getParameterValues("ids[]");
        if (ids == null)
            return JsonResult.error(-1,"参数异常");
        for(String id : ids){
            shorderSrv.delete("where id="+id);
            orderitemSrv.delete("where orderid="+id);
        }
        return JsonResult.success(1,"操作成功");
    }


    @ResponseBody
    @PostMapping("/admin/shorder/saletongji")
    public JsonResult saleTongji() {

        String begdate = request.getParameter("begindate");
        String enddate = request.getParameter("enddate");
        HashMap<String,Object> map=new HashMap<>();
        if(begdate!=null)
            map.put("begdate",begdate);
        if(enddate!=null)
            map.put("enddate",enddate);
        List<HashMap<String,Object>> listMap=shorderSrv.saleStat(map);

        if(listMap!=null)
            request.setAttribute("listMap",listMap);

        return JsonResult.success(1,"成功",listMap);

    }




    @ResponseBody
    @PostMapping("/admin/shorder/cancel")
    public JsonResult cancel(){
        String id=request.getParameter("id");

        if(!StringUtil.isNumeric(id))
            return JsonResult.error(-1,"病历编号异常");

        shorderSrv.executeUpdate("update shorder set state=5 where id="+id);
        orderitemSrv.executeUpdate("update  orderitem set state=5 where orderid="+id);

        return JsonResult.success(1,"付款成功");


    }


    @ResponseBody
    @PostMapping("/admin/shorder/info")
    public JsonResult info(){
        String id=request.getParameter("id");
        String state=request.getParameter("state");
        if(id==null||id=="")
            return JsonResult.error(-1,"需要id参数");
        if(!StringUtil.isNumeric(id)){
            return JsonResult.error(-2,"id参数应该为数字");
        }
        HashMap map=new HashMap<String,Object>();
        if(id!=null)
            map.put("id",id);
        if(state!=null)
            map.put("state",state);
        OrderDTO order = shorderSrv.loadPlus(map);
        return JsonResult.success(1,"获取病历成功",order);

    }


    @ResponseBody
    @PostMapping("/admin/shorder/save")
    public JsonResult  save(){
        String payload=getRequestPayload(request);
        System.out.println("payload="+payload);
        CreateOrderDTO orderDTO = JSONObject.parseObject(payload, CreateOrderDTO.class);
        JsonResult vr= shorderSrv.validateStock(orderDTO);
        if(vr.getStateCode()<0)
            return vr;
        shorderSrv.createOrder(orderDTO);
        guahaoSrv.executeUpdate("update guahao set state=3 where id="+orderDTO.getAddid());
        return JsonResult.success(1,"下单成功");
    }



    @ResponseBody
    @PostMapping("/admin/shorder/shlist")
    public JsonResult shlist(){
        String publisher=request.getParameter("publisher");
        String state=request.getParameter("state");

        if(publisher==null||publisher=="")
            return JsonResult.error(-1,"请提供商户账号");

        HashMap map=new HashMap<String,Object>();
        if(publisher!=null)
            map.put("publisher",publisher);
        if(state!=null)
            map.put("state",state);

        List<OrderDTO> purchaseOrder = shorderSrv.getEntityPlus(map);
        return JsonResult.success(1,"获取病历成功",purchaseOrder);

    }


	@ResponseBody
	@PostMapping("/admin/shorder/list")
	public JsonResult list(){
    	String purchaser=request.getParameter("purchaser");
    	String state=request.getParameter("state");
        String ddno = request.getParameter("ddno");
        String doctorid=request.getParameter("doctorid");
        String ispaged = request.getParameter("ispaged");


        HashMap map=new HashMap<String,Object>();
    	if(purchaser!=null){
            if(purchaser!=null&&!StringUtil.isNumeric(purchaser)){
                return JsonResult.error(-2,"参数应该为数字");
            }
           map.put("purchaser",purchaser);
    	}
    	if(doctorid!=null)
    	    map.put("doctorid",doctorid);
    	if(state!=null)
    	    map.put("state",state);
        if (ddno != null && !ddno.isEmpty())
            map.put("ddno",ddno);
        int pageindex = 1;
        int pagesize = 10;
        String currentpageindex = request.getParameter("currentpageindex");
        String currentpagesize = request.getParameter("pagesize");
        if (currentpageindex != null && !currentpageindex.isEmpty())
            pageindex = Integer.parseInt(currentpageindex);
        if (currentpagesize != null && !currentpagesize.isEmpty())
            pagesize = Integer.parseInt(currentpagesize);
        if (!"-1".equals(ispaged)) {
            PageHelper.startPage(pageindex, pagesize);
            List<OrderDTO> list = shorderSrv.getEntityPlus(map);
            PageInfo<OrderDTO> pageInfo = new PageInfo<>(list);
            return JsonResult.success(1, "获取病历成功", pageInfo);
        }
        return JsonResult.success(1, "获取病历成功", shorderSrv.getEntityPlus(map));

    }

    @ResponseBody
    @PostMapping("/admin/shorder/doctorMedicalList")
    public JsonResult doctorMedicalList() {
        String doctorid = request.getParameter("doctorid");
        String ddno = request.getParameter("ddno");
        if (doctorid == null || doctorid.isEmpty()) {
            return JsonResult.error(-1, "doctorid不能为空");
        }
        HashMap<String, Object> map = new HashMap<>();
        map.put("doctorid", Integer.valueOf(doctorid));
        if (ddno != null && !ddno.isEmpty()) {
            map.put("ddno", ddno);
        }
        List<OrderDTO> orders = shorderSrv.getEntityPlus(map);

        HashMap<String, Object> gmap = new HashMap<>();
        gmap.put("doctorid", Integer.valueOf(doctorid));
        if (ddno != null && !ddno.isEmpty()) {
            gmap.put("ddno", ddno);
        }
        List<Guahao> guahaos = guahaoSrv.getEntityPlus(gmap);
        List<HashMap<String, Object>> result = new ArrayList<>();
        java.util.Set<Integer> linkedGuahaoIds = new java.util.HashSet<>();
        if (orders != null) {
            for (OrderDTO o : orders) {
                HashMap<String, Object> item = new HashMap<>();
                item.put("type", "shorder");
                item.put("id", o.getId());
                item.put("ddno", o.getDdno());
                item.put("createtime", o.getCreatetime());
                item.put("purname", o.getPurname());
                item.put("puraccount", o.getPuraccount());
                item.put("state", o.getState());
                item.put("remark", o.getRemark());
                item.put("totalfee", o.getTotalfee());
                item.put("orderDetail", o.getOrderDetail());
                item.put("addid", o.getAddid());
                if (o.getAddid() > 0) {
                    linkedGuahaoIds.add(o.getAddid());
                }
                result.add(item);
            }
        }
        if (guahaos != null) {
            for (Guahao g : guahaos) {
                if (g.getState() == 8) {
                    continue;
                }
                if (linkedGuahaoIds.contains(g.getId())) {
                    continue;
                }
                HashMap<String, Object> item = new HashMap<>();
                item.put("type", "guahao");
                item.put("id", g.getId());
                item.put("ddno", g.getDdno());
                item.put("createtime", g.getCreatetime());
                item.put("purname", g.getHyname());
                item.put("puraccount", g.getHyaccount());
                item.put("state", g.getState());
                item.put("remark", g.getJzdes() != null && !g.getJzdes().isEmpty() ? g.getJzdes() : g.getDes());
                item.put("totalfee", g.getFee());
                item.put("orderDetail", new ArrayList<>());
                item.put("addid", g.getId());
                item.put("doctorname", g.getDoctorname());
                item.put("ksname", g.getKsname());
                result.add(item);
            }
        }
        result.sort((a, b) -> {
            String ta = a.get("createtime") != null ? a.get("createtime").toString() : "";
            String tb = b.get("createtime") != null ? b.get("createtime").toString() : "";
            return tb.compareTo(ta);
        });
        return JsonResult.success(1, "获取成功", result);
    }

	private String getRequestPayload(HttpServletRequest request){
        try {
            request.setCharacterEncoding("utf-8");
        } catch (UnsupportedEncodingException e) {
            e.printStackTrace();
        }
        BufferedReader br=null;
		try {
			br = new BufferedReader(new InputStreamReader(request.getInputStream(),"utf-8"));
		} catch (IOException e) {
			e.printStackTrace();
		}
		String line="";
		StringBuilder sb = new StringBuilder();
		try {
			while ((line = br.readLine()) != null) {
				sb.append(line);
			}
		}catch (IOException e){

		}
		return sb.toString();
	}



}
