package com.daowen.mapper;

import com.daowen.entity.Scheduling;
import com.daowen.ssm.simplecrud.SimpleMapper;
import org.springframework.stereotype.Repository;

import java.util.HashMap;
import java.util.List;

/*
*  排班
**/
@Repository
public interface SchedulingMapper extends SimpleMapper<Scheduling> {

          List<Scheduling>   getEntityPlus(HashMap map);
          
           Scheduling   loadPlus(HashMap map);

}