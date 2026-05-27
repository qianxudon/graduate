package com.daowen.service;

import com.daowen.entity.Shijianduan;
import com.daowen.mapper.ShijianduanMapper;
import com.daowen.ssm.simplecrud.SimpleBizservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;

@Service
public   class ShijianduanService extends  SimpleBizservice<ShijianduanMapper>{

      @Autowired
      private ShijianduanMapper shijianduanMapper;



          public  List<Shijianduan>   getEntityPlus(HashMap map){
               return  shijianduanMapper.getEntityPlus(map);
          }
          
          public  Shijianduan   loadPlus(HashMap map){
              return shijianduanMapper.loadPlus(map);
          }
          
           public  Shijianduan   loadPlus(int id){
                 HashMap map = new HashMap();
	         map.put("id",id);
	        return this.loadPlus(map);
          }
     
}