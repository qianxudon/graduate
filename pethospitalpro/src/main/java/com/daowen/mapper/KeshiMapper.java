package com.daowen.mapper;
import com.daowen.ssm.simplecrud.SimpleMapper;
import com.daowen.entity.Keshi;
import org.springframework.stereotype.Repository;
import java.util.*;
/*
*  宠物科室
**/
@Repository
public interface KeshiMapper  extends SimpleMapper<Keshi> {

          List<Keshi>   getEntityPlus(Map map);
          
          Keshi  loadPlus(Map map);
          
          

}