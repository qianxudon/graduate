package com.daowen.service.impl;

import cn.hutool.http.HttpRequest;
import cn.hutool.http.HttpResponse;
import cn.hutool.json.JSONArray;
import cn.hutool.json.JSONObject;
import cn.hutool.json.JSONUtil;
import com.daowen.service.AIRecommendService;
import org.springframework.stereotype.Service;

/**
 * AI推荐服务实现类
 */
@Service
public class AIRecommendServiceImpl implements AIRecommendService {


    // DeepSeek API配置
    private static final String DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";
    private static final String API_KEY = "sk-a7a3dda81838401fbc266e4abf8150d6";

    @Override
    public String getRecommen(String userQuery) {
        System.out.println("=== DeepSeek正在查询数据库 ===");
        // 调用DeepSeek AI进行智能推荐
        JSONObject requestBody = new JSONObject();
        requestBody.put("model", "deepseek-chat");

        JSONArray messages = new JSONArray();
        // 系统提示词 - 让AI成为数据库查询专家
        JSONObject systemMessage = new JSONObject();
        systemMessage.put("role", "system");
        systemMessage.put("content",
                "你是就医问诊的专业AI助手，名叫\"小医\"，专门为用户各种生病症状的等专业建议。\n" +
                        "请用亲切、专业的语言回答用户问题，多使用医疗和营养相关的专业知识，回复要分段分点，结构清晰。一次性返回数据，字数控制在两百字之内。\n\n"

        );
        JSONObject userMessage = new JSONObject();
        userMessage.put("role", "user");
        userMessage.put("content",
                "用户需求: " + userQuery + "\n\n" +
                        "\n请分析用户需求，给出专业的建议。"
        );

        messages.add(systemMessage);
        messages.add(userMessage);
        requestBody.put("messages", messages);
        requestBody.put("max_tokens", 2000);
        requestBody.put("temperature", 0.1); // 降低随机性，提高准确性

        System.out.println("正在发送请求给DeepSeek AI...");
        System.out.println("请求数据大小: " + requestBody.toString().length() + " 字符");

        try {
            HttpResponse response = HttpRequest.post(DEEPSEEK_API_URL)
                    .header("Authorization", "Bearer " + API_KEY)
                    .header("Content-Type", "application/json")
                    .body(requestBody.toString())
                    .timeout(60000) // 增加超时时间
                    .execute();

            System.out.println("DeepSeek响应状态码: " + response.getStatus());

            if (response.getStatus() == 200) {
                String responseBody = response.body();
                System.out.println("DeepSeek响应长度: " + responseBody.length() + " 字符");

                JSONObject responseJson = JSONUtil.parseObj(responseBody);
                JSONArray choices = responseJson.getJSONArray("choices");

                if (choices != null && choices.size() > 0) {
                    JSONObject choice = choices.getJSONObject(0);
                    JSONObject message = choice.getJSONObject("message");
                    String content = message.getStr("content");

                    System.out.println("=== DeepSeek AI推荐结果 ===");
                    System.out.println(content);
                    System.out.println("========================");

                    return content;
                } else {
                    System.out.println("DeepSeek响应格式异常: 没有choices");
                }
            } else {
                System.out.println("DeepSeek API调用失败: " + response.getStatus());
                System.out.println("错误信息: " + response.body());
            }

        } catch (Exception e) {
            System.out.println("DeepSeek API调用异常: " + e.getMessage());
            e.printStackTrace();
        }
        return null;
    }
}
