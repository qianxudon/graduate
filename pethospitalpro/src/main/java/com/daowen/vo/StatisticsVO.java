package com.daowen.vo;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonInclude.Include;

@JsonInclude(Include.NON_NULL)
public class StatisticsVO {

    private static final long serialVersionUID = 7516252502556396978L;

    /**
     * key
     */
    private Object typeName;

    /**
     * value
     */
    private Object typeValue;

    public Object getTypeName() {
        return typeName;
    }

    public void setTypeName(Object typeName) {
        this.typeName = typeName;
    }

    public Object getTypeValue() {
        return typeValue;
    }

    public void setTypeValue(Object typeValue) {
        this.typeValue = typeValue;
    }
}
