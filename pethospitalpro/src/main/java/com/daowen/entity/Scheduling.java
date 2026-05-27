package com.daowen.entity;

import com.fasterxml.jackson.annotation.JsonFormat;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Transient;
import java.util.Date;

/**
 * 排班
 */
@Entity
public class Scheduling {


    //编码

    @Id
    private int id;


    //宠物医生编号

    private int doctid;


    //值班日期

    @JsonFormat(pattern = "yyyy-MM-dd")
    private Date zbdate;


    //就诊号数

    private int maxcount;

    @Transient
    private String gno;
    @Transient
    private String doctname;
    @Transient
    private String ksname;

    //已挂号人数
    private int usedcount;

    public int getUsedcount() {
        return usedcount;
    }

    public void setUsedcount(int usedcount) {
        this.usedcount = usedcount;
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

    public String getDoctname() {
        return doctname;
    }

    public void setDoctname(String doctname) {
        this.doctname = doctname;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getDoctid() {
        return doctid;
    }

    public void setDoctid(int doctid) {
        this.doctid = doctid;
    }

    public Date getZbdate() {
        return zbdate;
    }

    public void setZbdate(Date zbdate) {
        this.zbdate = zbdate;
    }

    public int getMaxcount() {
        return maxcount;
    }

    public void setMaxcount(int maxcount) {
        this.maxcount = maxcount;
    }

}