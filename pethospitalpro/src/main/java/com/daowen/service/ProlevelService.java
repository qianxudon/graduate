package com.daowen.service;
import com.daowen.entity.*;
import org.springframework.stereotype.Service;
import com.daowen.mapper.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.daowen.ssm.simplecrud.SimpleBizservice;

import java.util.HashMap;
import java.util.List;
@Service
public   class  ProlevelService extends  SimpleBizservice<ProlevelMapper>{

      @Autowired
      private  ProlevelMapper  prolevelMapper;



          public  List<Prolevel>   getEntityPlus(HashMap map){
               return  prolevelMapper.getEntityPlus(map);
          }
          
          public  Prolevel   loadPlus(HashMap map){
              return prolevelMapper.loadPlus(map);
          }
          
           public  Prolevel   loadPlus(int id){
                 HashMap map = new HashMap();
	         map.put("id",id);
	        return this.loadPlus(map);
          }
     
}