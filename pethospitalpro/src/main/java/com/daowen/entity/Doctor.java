package com.daowen.entity;

import com.fasterxml.jackson.annotation.JsonFormat;

import java.util.Date;
import javax.persistence.*;

@Entity
public class Doctor {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int id;
    private String name;
    private String sex;

    private String jiguan;
    private String minzu;

    private int zcid;

    public int getZcid() {
        return zcid;
    }

    public void setZcid(int zcid) {
        this.zcid = zcid;
    }

    private String mobile;
    private String photo;
    @JsonFormat(pattern = "yyyy-MM-dd")
    private Date rzdate;
    private String des;
    private String gno;
    private String xueli;
    private String password;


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

    public String getSex() {
        return sex;
    }

    public void setSex(String sex) {
        this.sex = sex;
    }

    public String getJiguan() {
        return jiguan;
    }

    public void setJiguan(String jiguan) {
        this.jiguan = jiguan;
    }

    public String getMinzu() {
        return minzu;
    }

    public void setMinzu(String minzu) {
        this.minzu = minzu;
    }


    public String getMobile() {
        return mobile;
    }

    public void setMobile(String mobile) {
        this.mobile = mobile;
    }

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    public Date getRzdate() {
        return rzdate;
    }

    public void setRzdate(Date rzdate) {
        this.rzdate = rzdate;
    }

    public String getDes() {
        return des;
    }

    public void setDes(String des) {
        this.des = des;
    }

    public String getGno() {
        return gno;
    }

    public void setGno(String gno) {
        this.gno = gno;
    }

    public String getXueli() {
        return xueli;
    }

    public void setXueli(String xueli) {
        this.xueli = xueli;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    @Transient
    private String ksname;
    @Transient
    private String zbdate;
    @Transient
    private String zbid;
    @Transient
    private String zcname;
    @Transient
    private Double ghprice;

    public String getZbid() {
        return zbid;
    }

    public void setZbid(String zbid) {
        this.zbid = zbid;
    }

    public Double getGhprice() {
        return ghprice;
    }

    public void setGhprice(Double ghprice) {
        this.ghprice = ghprice;
    }

    public String getZcname() {
        return zcname;
    }

    public void setZcname(String zcname) {
        this.zcname = zcname;
    }

    public String getKsname() {
        return ksname;
    }

    public void setKsname(String ksname) {
        this.ksname = ksname;
    }

    private int ksid;

    public int getKsid() {
        return ksid;
    }

    public void setKsid(int ksid) {
        this.ksid = ksid;
    }

    public String getZbdate() {
        return zbdate;
    }

    public void setZbdate(String zbdate) {
        this.zbdate = zbdate;
    }
}
