package com.daowen.entity;
import java.util.Date;
import javax.persistence.*;
@Entity
public class Paiban
{
@Id
@GeneratedValue(strategy =GenerationType.AUTO)
   private int id ;
   public int getId() 
   {
      return id;
  }
   public void setId(int id) 
   {
      this.id= id;
  }
   private String gno ;
   public String getGno() 
   {
      return gno;
  }
   public void setGno(String gno) 
   {
      this.gno= gno;
  }
   private String doctname ;
   public String getDoctname() 
   {
      return doctname;
  }
   public void setDoctname(String doctname) 
   {
      this.doctname= doctname;
  }
   private Date pbdate ;
   public Date getPbdate() 
   {
      return pbdate;
  }
   public void setPbdate(Date pbdate) 
   {
      this.pbdate= pbdate;
  }
   private int maxcount ;
   public int getMaxcount() 
   {
      return maxcount;
  }
   public void setMaxcount(int maxcount) 
   {
      this.maxcount= maxcount;
  }
}
