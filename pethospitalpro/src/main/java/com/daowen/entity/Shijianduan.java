package com.daowen.entity;

import com.fasterxml.jackson.annotation.JsonFormat;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;
import java.util.Date;

/**
 * 时间段
 */
@Entity
public class Shijianduan {


    //编码

    @Id
    private int id;


    //名称

    private String name;


    //开始时间
    @JsonFormat(pattern = "HH:mm")
    private Date begtime;


    //结束时间

    @JsonFormat(pattern = "HH:mm")
    private Date endtime;


    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Date getBegtime() {
        return begtime;
    }

    public void setBegtime(Date begtime) {
        this.begtime = begtime;
    }

    public Date getEndtime() {
        return endtime;
    }

    public void setEndtime(Date endtime) {
        this.endtime = endtime;
    }


    private double shichang;

    public double getShichang() {
        return shichang;
    }

    public void setShichang(double shichang) {
        this.shichang = shichang;
    }

}