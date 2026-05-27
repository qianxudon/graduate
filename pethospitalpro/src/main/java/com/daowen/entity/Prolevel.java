package com.daowen.entity;

import java.util.Date;

import javax.persistence.*;

/**
 * 挂号价格
 */
@Entity
public class Prolevel {


    //编码

    @Id
    private int id;


    //名称

    private String name;


    //价格（元）

    private Double price;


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

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

}