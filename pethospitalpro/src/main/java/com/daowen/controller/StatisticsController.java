package com.daowen.controller;

import com.daowen.mapper.GuahaoMapper;
import com.daowen.ssm.simplecrud.SimpleController;
import com.daowen.util.JsonResult;
import com.daowen.vo.StatisticsVO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.List;

/**
 * 统计
 */
@Controller
public class StatisticsController extends SimpleController {

    @Autowired
    private GuahaoMapper guahaoMapper;

    /**
     * 药品销量统计
     *
     * @return
     */
    @ResponseBody
    @PostMapping("/admin/statistics/c1")
    public JsonResult c1() {
        List<StatisticsVO> vos = guahaoMapper.c1();
        return JsonResult.success(1, "统计成功", vos);
    }

    /**
     * 消费统计
     *
     * @return
     */
    @ResponseBody
    @PostMapping("/admin/statistics/c2")
    public JsonResult c2() {
        List<StatisticsVO> vos = guahaoMapper.c2();
        return JsonResult.success(1, "统计成功", vos);
    }
}
