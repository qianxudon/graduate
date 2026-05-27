package com.daowen.mapper;

import com.daowen.entity.Shijianduan;
import com.daowen.ssm.simplecrud.SimpleMapper;
import org.springframework.stereotype.Repository;

import java.util.HashMap;
import java.util.List;

/*
*  时间段
**/
@Repository
public interface ShijianduanMapper extends SimpleMapper<Shijianduan> {

          List<Shijianduan>   getEntityPlus(HashMap map);
          
           Shijianduan   loadPlus(HashMap map);

}