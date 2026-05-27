package com.daowen.mapper;
import com.daowen.entity.*;
import com.daowen.ssm.simplecrud.SimpleMapper;
import org.springframework.stereotype.Repository;
import java.util.*;
/*
*  挂号价格
**/
@Repository
public interface ProlevelMapper  extends SimpleMapper<Prolevel> {

          List<Prolevel>   getEntityPlus(HashMap map);
          
           Prolevel   loadPlus(HashMap map);

}