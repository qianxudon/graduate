package com.daowen.service;

import com.daowen.entity.Scheduling;
import com.daowen.mapper.SchedulingMapper;
import com.daowen.ssm.simplecrud.SimpleBizservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;

@Service
public   class SchedulingService extends  SimpleBizservice<SchedulingMapper>{

      @Autowired
      private  SchedulingMapper  schedulingMapper;



          public  List<Scheduling>   getEntityPlus(HashMap map){
               return  schedulingMapper.getEntityPlus(map);
          }
          
          public  Scheduling   loadPlus(HashMap map){
              return schedulingMapper.loadPlus(map);
          }
          
           public  Scheduling   loadPlus(int id){
                 HashMap map = new HashMap();
	         map.put("id",id);
	        return this.loadPlus(map);
          }
     
}