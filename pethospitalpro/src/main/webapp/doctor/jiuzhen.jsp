<%@ page language="java" import="java.util.*" pageEncoding="UTF-8" %>
<%@ page contentType="text/html;charset=UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ include file="law.jsp" %>

<!DOCTYPE html >
<html>
<head>

	<title>挂号信息查看</title>
	<link href="${pageContext.request.contextPath}/webui/bootstrap/css/bootstrap.css" rel="stylesheet" type="text/css"/>
	<link href="${pageContext.request.contextPath}/webui/bootstrap/css/font-awesome.css" rel="stylesheet"
		  type="text/css"/>
	<script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vue.js"></script>
	<script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vue-resource-1.3.4.js"></script>
	<link href="${pageContext.request.contextPath}/webui/vue/elementui/theme-chalk/index.css" rel="stylesheet"/>
	<script src="${pageContext.request.contextPath}/webui/vue/elementui/index.js"></script>
	<script type="text/javascript" src="${pageContext.request.contextPath}/webui/vue/vueutil.js"></script>
	<link href="${pageContext.request.contextPath}/admin/css/web2table.css" rel="stylesheet" type="text/css"/>
	<link href="${pageContext.request.contextPath}/admin/css/box.all.css" rel="stylesheet" type="text/css"/>
	<script src="${pageContext.request.contextPath}/admin/js/SmartStorage.js"></script>
	<script src="${pageContext.request.contextPath}/webui/vuecontrol/dwvuecontrol.umd.js"></script>
	<script src="${pageContext.request.contextPath}/webui/quill/quill.min.js"></script>
	<script src="${pageContext.request.contextPath}/webui/quill/vue-quill-editor.js"></script>
	<link href="${pageContext.request.contextPath}/webui/quill/quill.core.css" rel="stylesheet"/>
	<link href="${pageContext.request.contextPath}/webui/quill/quill.snow.css" rel="stylesheet"/>
	<link href="${pageContext.request.contextPath}/webui/quill/quill.bubble.css" rel="stylesheet"/>

</head>
<body>
<div id="app">
	<div class="search-title">
		<h2>
			就诊登记
		</h2>
		<div class="description">
		</div>
	</div>
	<table class="smart-table" border="1" cellspacing="1" width="100%">


		<tr>
			<td class="tlabel" width="10%" align="right">病历号:</td>
			<td width="*">
				{{guahao.ddno}}
			</td>

			<td class="tlabel" width="10%" align="right">宠物医生:</td>
			<td width="*">
				{{guahao.doctorname}}--{{guahao.gno}}
			</td>
		</tr>


		<tr>
			<td class="tlabel" width="10%" align="right">宠物科室:</td>
			<td width="*">
				{{guahao.ksname}}
			</td>

			<td class="tlabel" align="right">预约时间:</td>
			<td>
				{{guahao.yydate}}
			</td>
		</tr>


		<tr>
			<td class="tlabel" width="10%" align="right">状态:</td>
			<td width="*">
				<span v-if="guahao.state==1">等待付款</span>
				<span v-if="guahao.state==2">待就诊</span>
				<span v-if="guahao.state==3">已就诊</span>
				<span v-if="guahao.state==8">已取消</span>

			</td>

			<td class="tlabel" width="10%" align="right">费用(元):</td>
			<td width="*">
				{{guahao.fee}}¥
			</td>
		</tr>


		<tr>
			<td class="tlabel" align="right">下单时间:</td>
			<td>
				{{guahao.createtime}}
			</td>

			<td class="tlabel" width="10%" align="right">宠物主人:</td>
			<td width="*">
				{{guahao.hyname}}--{{guahao.hyaccount}}
			</td>
		</tr>


		<tr>
			<td class="tlabel" width="10%" align="right">说明:</td>
			<td colspan="3" width="*">
				{{guahao.des}}
			</td>
		</tr>

		<tr>
			<td class="tlabel" width="10%" align="right">开药:</td>
			<td colspan="3" width="*">
				<el-button type="danger" @click="kydlg=true" icon="el-icon-check">开药</el-button>
			</td>
		</tr>






	</table>


	<div v-if="cartItems.length>0" class="shopcart-box">

		<div class="bd">
			<table class="table table-striped table-hover table-bordered">
				<thead>
				<tr>
					<th>药品</th>
					<th>名称</th>
					<th>数量</th>
					<th>单价(元)</th>
					<th>金额(元)</th>
					<th>操作</th>
				</tr>
				</thead>
				<tbody>
				<tr v-for="item in cartItems" :key="item.id">
					<td>

						<a :href="hostHead+'/e/shangpininfo.jsp?id='+item.id">
							<img width="120" height="120" :src="hostHead+item.value.tupian"/>
						</a>

					</td>
					<td>{{item.value.name}}</td>
					<td>
						<el-input-number v-model="item.value.count" @change="countChange(item.value)"  :min="1" :max="10" label="描述文字"></el-input-number>
					</td>
					<td>{{ item.value.price }}¥</td>
					<td>{{ item.value.count*item.value.price }}¥</td>
					<td><span class="el-button el-button--primary" @click="removeHandler(item.id)"><i class="el-icon-delete"></i>删除</span></td>
				</tr>
				</tbody>

			</table>

			<div class="cart-tool">

				<div class="pull-left">
					已选药品 <span>{{selectedCount}}</span> 件
					合计{{totalPrice}}¥

				</div>
			</div>
		</div>
	</div>


	<table class="grid" width="100%"   cellpadding="0" cellspacing="0">

		<tr>
			<td width="10%" align="right" height="34px">
				病历登记:
			</td>
			<td>
				<quill-editor v-model="remark" :options="{placeholder: '病历说明'}"></quill-editor>

			</td>
		</tr>

		<tr>
			<td colspan="2" height="34px">

				<el-button  @click="newShorder"  type="danger" icon="el-icon-plus">病历登记</el-button>


			</td>

		</tr>

	</table>

	<el-dialog width="95%" title="就诊开药" :visible.sync="kydlg">


		<div class="video-list">

			<div class="filter-box">

				<div class="item">

					<div class="title">宠物服务类别:</div>
					<div class="content-list">
						<ul>
							<li v-for="(item,index) in listSpcategory">
								<span class="subtype" :class="{active:index==selectedIndex}"  @click="getShangpin(item.id,index)" >{{item.name}}</span>
							</li>
						</ul>
					</div>
				</div>
			</div>
			<div class="bd">

				<div v-for="shangpin in listShangpin" class="item">
					<div class="card">

						<div class="pic">
							<a :href="hostHead+'/huiyuan/shangpindetails.jsp?id='+shangpin.id">

								<img class="image" :src="hostHead+shangpin.tupian"/>
							</a>

						</div>
						<div class="name">
							{{shangpin.name}}

						</div>
						<div >
							{{shangpin.kucun}}{{shangpin.danwei}}
							   <el-button  icon="el-icon-plus" v-if="shangpin.kucun>0"  @click="addToCart(shangpin)">

								</el-button>

						</div>

					</div>
				</div>


				<div style="width:100%;" v-if="listShangpin.length==0" class="no-record-tip">
					<div  class="content">

						<i class="fa fa-warning"></i>
						暂无相关药品
					</div>

				</div>



			</div>
		</div>
		<div class="clear"></div>


		<el-pagination
				@size-change="pagesizeChange"
				@current-change="pageindexChange"
				:current-page="pageindex"
				:page-sizes="[pagesize]"
				:page-size="pagesize"
				layout="total, sizes, prev, pager, next, jumper"
				:total="total">
		</el-pagination>

	</el-dialog>



</div>
</body>
</html>


<script type="text/javascript">

	Vue.http.options.root = '${pageContext.request.contextPath}';
	Vue.http.options.emulateJSON = true;
	Vue.http.options.xhr = {withCredentials: true};
	Vue.use(window.VueQuillEditor);
	let vm = new Vue({
		el: "#app",
		data() {
			return {

				hostHead: '${pageContext.request.contextPath}',
				"guahao": {},
				listShangpin:[],
				listSpcategory:[],
				spname:"",
				pageindex:1,
				typeid:0,
				subtypeid:0,
				selectedIndex:0,
				lanmu:{},
				pagesize:10,
				total:10,
				remark:"",
				kydlg:false,
				cartItems:[],
				selectedAll:true

			}
		},
		methods: {
			//begin load
			async load() {
				let id = "${param.id}"
				let util = new VueUtil(this);
				if (id != "") {
					let url = "admin/guahao/load";
					let {data: res} = await util.http.post(url, {id: id});
					console.log("res", res);
					if (res != null && res.data != null)
						this.guahao = res.data;
				}
			},//end load

			pagesizeChange: function (pagesize) {
				this.pagesize = pagesize;
			},
			pageindexChange: function(pageindex){
				this.pageindex = pageindex;
				console.log(this.pageindex);
				this.getShangpin(this.typeid);

			},
			getSpcategory(){
				let url = "admin/spcategory/list";
				this.$http.post(url,{"ispaged":"-1"}).then(res => {
					console.log(res.data);
					if(res.data!=null&&res.data.data!=null) {
						this.listSpcategory = res.data.data;
					}
				});
			},
			getShangpin(typeid,index,spname) {
				this.typeid=typeid;
				this.selectedIndex=index;
				let param={
					currentpageindex:this.pageindex,
					pagesize:this.pagesize
				};
				if(typeid!=0)
					param.typeid=typeid;
				if(spname!=null)
					param.spname=spname;

				let url = "admin/shangpin/list";
				this.$http.post(url,param).then(res => {
					console.log(res.data);
					if(res.data!=null&&res.data.data!=null) {
						let pageInfo=res.data.data;
						this.total=pageInfo.total;
						this.listShangpin = pageInfo.list;
					}
				});
			},
			addToCart(shangpin){

				let cart=new SmartStorage();
				let cartitem={
					id:shangpin.id,
					name:shangpin.name,
					tupian:shangpin.tupian,
					count:1,
					selected:true,
					price:shangpin.price,
					typename:shangpin.typename
				};
				cart.add(shangpin.id,cartitem);
				this.kydlg=false;
				this.loadCart();
				//window.location.href=this.hostHead+"/huiyuan/mycart.jsp?type="+this.type;


			},
			countChange(item){
				console.log("item=",item);
				let cart=new SmartStorage();
				cart.update(item.id,item);
			},
			removeHandler(id){
				let shopcart=new SmartStorage();
				shopcart.remove(id);
				this.loadCart();

			},
			async loadCart(){
				let cart=new SmartStorage();
				this.cartItems=cart.getItems();
			},
			newShorder(){

				if (this.cartItems!=null&&this.cartItems.length ==0){
					if(!confirm("不开药？"))
						return;

				}
				let goods = [];
				this.cartItems.forEach(c => {
					if (c.value.selected) {
						goods.push({
							spid: c.value.id,
							count: c.value.count,
							price: c.value.price
						});
					}
				});

				let {data:res}= this.$http.post("admin/shorder/save", {
					purchaser:this.guahao.hyid,
					psstyle:"预约",
					doctorid:"${sessionScope.doctor.id}",
					remark:this.remark,
					addid:this.guahao.id,
					goods,
				},{
					emulateJSON:false
				});
				if (res!=null&&res.stateCode<0){
					this.$message.error(res.des);
					return;
				}
				new SmartStorage().clear();
				window.location.href=this.hostHead+"/doctor/shordermanager.jsp";

			}

		},
		created() {
			this.load();
			this.getSpcategory();
			this.getShangpin(this.typeid);
			this.loadCart();
		},
		computed:{
			totalPrice(){
				if(this.cartItems==null||this.cartItems.length==0)
					return 0;
				let sum=0;
				this.cartItems.forEach(c=>{
					if(c.value.selected)
						sum+=c.value.count*c.value.price;
				});
				return sum;
			},
			selectedCount(){
				if(this.cartItems==null||this.cartItems.length==0)
					return 0;
				let count=0;
				this.cartItems.forEach(c=>{
					if(c.value.selected)
						count++;
				});
				return count;
			}
		},
		watch:{
			cartItems:{
				handler() {
					let shopcart=new SmartStorage();
					this.cartItems.forEach(c=>{
						shopcart.update(c.id,c.value);
					});

				},
				immediate:false,
				deep:true
			}
		},

	});

</script>