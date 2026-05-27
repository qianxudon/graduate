package com.daowen.mapper;
import com.daowen.ssm.simplecrud.SimpleMapper;
import com.daowen.entity.Doctor;
import org.springframework.stereotype.Repository;
import java.util.*;
/*
*  宠物医生
**/
@Repository
public interface DoctorMapper  extends SimpleMapper<Doctor> {

          List<Doctor>   getEntityPlus(Map map);
          
          Doctor  loadPlus(Map map);
          
          

}