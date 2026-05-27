package com.daowen.entity;

import java.util.Date;

import javax.persistence.*;

/**
 * 挂号
 */
@Entity
public class Guahao {


    //编码

    @Id
    private int id;

    //时间段

    private String sjdname;

    public String getSjdname() {
        return sjdname;
    }

    public void setSjdname(String sjdname) {
        this.sjdname = sjdname;
    }
    private String zbid;

    public String getZbid() {
        return zbid;
    }

    public void setZbid(String zbid) {
        this.zbid = zbid;
    }

    private int sjdid;

    //病历号

    private String ddno;


    //宠物医生

    private int doctorid;


    //宠物科室

    private int ksid;


    //预约时间

    private Date yydate;


    //状态

    private int state;


    //费用(元)

    private Double fee;


    //下单时间

    private Date createtime;


    //说明

    private String des;



    private String jzdes;

    public String getJzdes() {
        return jzdes;
    }

    public void setJzdes(String jzdes) {
        this.jzdes = jzdes;
    }

    //宠物主人

    private int hyid;

    @Transient
    private String hyaccount;
    @Transient
    private String hyname;
    @Transient
    private String ksname;
    @Transient
    private String gno;
    @Transient
    private String doctorname;

    public int getSjdid() {
        return sjdid;
    }

    public void setSjdid(int sjdid) {
        this.sjdid = sjdid;
    }

    public String getHyaccount() {
        return hyaccount;
    }

    public void setHyaccount(String hyaccount) {
        this.hyaccount = hyaccount;
    }

    public String getHyname() {
        return hyname;
    }

    public void setHyname(String hyname) {
        this.hyname = hyname;
    }

    public String getKsname() {
        return ksname;
    }

    public void setKsname(String ksname) {
        this.ksname = ksname;
    }

    public String getGno() {
        return gno;
    }

    public void setGno(String gno) {
        this.gno = gno;
    }

    public String getDoctorname() {
        return doctorname;
    }

    public void setDoctorname(String doctorname) {
        this.doctorname = doctorname;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getDdno() {
        return ddno;
    }

    public void setDdno(String ddno) {
        this.ddno = ddno;
    }

    public int getDoctorid() {
        return doctorid;
    }

    public void setDoctorid(int doctorid) {
        this.doctorid = doctorid;
    }

    public int getKsid() {
        return ksid;
    }

    public void setKsid(int ksid) {
        this.ksid = ksid;
    }

    public Date getYydate() {
        return yydate;
    }

    public void setYydate(Date yydate) {
        this.yydate = yydate;
    }

    public int getState() {
        return state;
    }

    public void setState(int state) {
        this.state = state;
    }

    public Double getFee() {
        return fee;
    }

    public void setFee(Double fee) {
        this.fee = fee;
    }

    public Date getCreatetime() {
        return createtime;
    }

    public void setCreatetime(Date createtime) {
        this.createtime = createtime;
    }

    public String getDes() {
        return des;
    }

    public void setDes(String des) {
        this.des = des;
    }

    public int getHyid() {
        return hyid;
    }

    public void setHyid(int hyid) {
        this.hyid = hyid;
    }

}
