<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>

<%@ include file="law.jsp" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>

    <title>统计分析</title>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/bootstrap.css" rel="stylesheet" type="text/css"/>
    <link href="${pageContext.request.contextPath}/webui/bootstrap/css/font-awesome.css" rel="stylesheet"
          type="text/css"/>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vue.js"></script>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vue-resource-1.3.4.js"></script>
    <link href="${pageContext.request.contextPath}/webui/vue/elementui/theme-chalk/index.css" rel="stylesheet"/>
    <script src="${pageContext.request.contextPath}/webui/vue/elementui/index.js"></script>
    <script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vueutil.js"></script>
    <link href="${pageContext.request.contextPath}/admin/css/web2table.css" rel="stylesheet" type="text/css"/>
    <script src="${pageContext.request.contextPath}/webui/jquery/jquery-1.9.0.js"></script>
    <script src="${pageContext.request.contextPath}/webui/echarts/echarts.js"></script>
</head>


<body>
<div id="app" class="panel panel-default">
    <div class="panel-heading">统计分析</div>
</div>
<div id="e1" style="width: 100%;height: 300px;"></div>
<div id="e2" style="width: 100%;height: 450px;"></div>
</body>
</html>


<script type="text/javascript">
    Vue.http.options.root = '${pageContext.request.contextPath}';
    Vue.http.options.emulateJSON = true;
    Vue.http.options.xhr = {withCredentials: true};

    let vm = new Vue({

        el: "#app",
        data() {
            return {
                hostHead: "${pageContext.request.contextPath}",
                selectedAll: false,
                listSportlog: [],
                pageindex: 1, //初始页
                pagesize: 10,
                total: 10,
                c1s: [],
                c2s: [],
            }
        },
        methods: {
            async search1() {

                let chartDom = document.getElementById('e1');
                let myChart = echarts.init(chartDom);

                let url = "admin/statistics/c1";
                let param = {};
                let util = new VueUtil(this);
                let res = await util.http.post(url, param);
                console.log("res1.data", res.data);
                if (res.data != null) {
                    console.log("res1.-1");
                    let xdata=[];
                    let ydata=[];
                    xdata=res.data.data.map(c=>c['typeName']);
                    ydata=res.data.data.map(c=>c['typeValue']);
                    let option = {
                        title: [
                            {
                                text: '宠物医生收费统计'
                            }
                        ],
                        xAxis: {
                            type: 'category',
                            data: xdata
                        },
                        yAxis: {
                            type: 'value'
                        },
                        series: [
                            {
                                data: ydata,
                                type: 'bar',
                                label: {
                                    show: true,
                                    position: 'middle',
                                    formatter: '{b}: {c}'
                                }
                            }
                        ],
                        animation: false
                    };
                    myChart.setOption(option);
                }
            },
            async search2() {

                let chartDom = document.getElementById('e2');
                let myChart = echarts.init(chartDom);

                let url = "admin/statistics/c2";
                let param = {};
                let util = new VueUtil(this);
                let res = await util.http.post(url, param);
                console.log("res1.data", res.data);
                if (res.data != null) {
                    console.log("res1.-1");
                    let xdata=[];
                    let ydata=[];
                    xdata=res.data.data.map(c=>c['typeName']);
                    ydata=res.data.data.map(c=>c['typeValue']);
                    let max = 0;
                    for (let i= 0; i < ydata.length; i++){
                        if(max <= ydata[i]){
                            max = ydata[i];
                        }
                    }
                    let option = {
                        title: [
                            {
                                text: '用户费用统计'
                            }
                        ],
                        polar: {
                            radius: [30, '80%']
                        },
                        radiusAxis: {
                            max: max
                        },
                        angleAxis: {
                            type: 'category',
                            data: xdata,
                            startAngle: 75
                        },
                        tooltip: {},
                        series: {
                            type: 'bar',
                            data: ydata,
                            coordinateSystem: 'polar',
                            label: {
                                show: true,
                                position: 'middle',
                                formatter: '{b}: {c}'
                            }
                        },
                        animation: false
                    };
                    myChart.setOption(option);
                }
            },
        },
        created() {
            this.search1();
            this.search2();
        }
    });

</script>
