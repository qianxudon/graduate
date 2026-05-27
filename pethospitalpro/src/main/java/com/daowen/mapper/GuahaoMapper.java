package com.daowen.mapper;
import com.daowen.entity.Guahao;
import com.daowen.entity.Huiyuan;
import com.daowen.ssm.simplecrud.SimpleMapper;
import com.daowen.vo.StatisticsVO;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public interface GuahaoMapper extends SimpleMapper<Guahao> {

     public List<Huiyuan> getOperationHy(Map map);

     List<Guahao>   getEntityPlus(HashMap map);

     Guahao   loadPlus(HashMap map);

     List<StatisticsVO> c1();

     List<StatisticsVO> c2();
}
