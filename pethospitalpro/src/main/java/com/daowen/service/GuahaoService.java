package com.daowen.service;
import com.daowen.entity.Guahao;
import com.daowen.entity.Huiyuan;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.daowen.mapper.GuahaoMapper;
import com.daowen.ssm.simplecrud.SimpleBizservice;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class GuahaoService extends SimpleBizservice<GuahaoMapper>{
    @Autowired
    private GuahaoMapper guahaoMapper;

    public List<Huiyuan> getOperationHy(Map map){
        return guahaoMapper.getOperationHy(map);
    }

    public  List<Guahao>   getEntityPlus(HashMap map){
        return  guahaoMapper.getEntityPlus(map);
    }

    public  Guahao   loadPlus(HashMap map){
        return guahaoMapper.loadPlus(map);
    }

    public  Guahao   loadPlus(int id){
        HashMap map = new HashMap();
        map.put("id",id);
        return this.loadPlus(map);
    }

}
