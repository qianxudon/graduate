package com.daowen.controller;

import com.daowen.common.Result;
import com.daowen.service.AIRecommendService;
import com.daowen.ssm.simplecrud.SimpleController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;

/**
 * AI推荐控制器
 */
@RestController
@RequestMapping("/aiRecommend")
public class AIRecommendController extends SimpleController {

    @Resource
    private AIRecommendService aiRecommendService;

    /**
     * AI问答
     *
     * @return 推荐结果
     */
    @PostMapping("/recommend")
    public Result recommend() {
        try {
            String userQuery = request.getParameter("query");
            if (userQuery == null || userQuery.trim().isEmpty()) {
                return Result.error("400", "请输入您的需求");
            }

            String str = aiRecommendService.getRecommen(userQuery.trim());
            return Result.success(str);
        } catch (Exception e) {
            e.printStackTrace();
            return Result.error("500", "推荐服务暂时不可用，请稍后再试");
        }
    }
}
