package com.daowen.service;
import com.daowen.entity.Keshi;
import com.daowen.mapper.KeshiMapper;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import com.daowen.ssm.simplecrud.SimpleBizservice;
import java.util.*;

@Service
public   class  KeshiService extends  SimpleBizservice<KeshiMapper>{

      @Autowired
      private  KeshiMapper  keshiMapper;


       public List<Keshi> getEntityPlus(Map map){
          return  keshiMapper.getEntityPlus(map);
      }

      public  Keshi   loadPlus(Map map ){
            return  keshiMapper.loadPlus(map);
      }
      
     public  Keshi   loadPlus(int id ){
             HashMap map=new HashMap();
             map.put("id",id);
            return  keshiMapper.loadPlus(map);
      }


     
}