package com.daowen.service;
import com.daowen.entity.Doctor;
import com.daowen.mapper.DoctorMapper;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import com.daowen.ssm.simplecrud.SimpleBizservice;
import java.util.*;

@Service
public   class  DoctorService extends  SimpleBizservice<DoctorMapper>{

      @Autowired
      private  DoctorMapper  doctorMapper;


       public List<Doctor> getEntityPlus(Map map){
          return  doctorMapper.getEntityPlus(map);
      }

      public  Doctor   loadPlus(Map map ){
            return  doctorMapper.loadPlus(map);
      }
      
     public  Doctor   loadPlus(int id ){
             HashMap map=new HashMap();
             map.put("id",id);
            return  doctorMapper.loadPlus(map);
      }


     
}