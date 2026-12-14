import "../styles/oolong.css";
const background = "门店日常运营由单人独立负责，需要同时管理消费者服务、产品出品、库存盘点及采购订货。不同物料在消耗速度、保质期及采购周期方面存在差异，尤其面临节假日供应中断和跨境采购周期不确定等问题，因此需要根据不同物料特性制定库存监控及补货策略。";
const objectives = ["保障供应连续性：应对节假日供应商停供及跨境采购周期长等问题。", "优化库存与采购管理：根据消耗速度、库存水平、保质期及采购周期制定补货策略。", "控制库存风险：平衡库存安全与物料损耗。", "维持门店正常运营：建立可执行的库存监控、采购及异常处理机制。"];
const cases = [
  { title: "圣诞节期间的供应保障", challenge: "圣诞节期间供应商休假，常规每周三次的新鲜牛奶配送暂停。同时，鸡蛋、奶油、奶油奶酪等短保质期物料不适合提前大量储备。", actions: ["长保质期物料：提前采购一批长储牛奶，作为节日期间的备用库存。", "短保质期物料：不提前大量储备鸡蛋、奶油及奶油奶酪，安排当班人员在开店前前往超市采购，或通过线上超市配送补充。"] },
  { title: "中国进口原材料的库存预警", challenge: "珍珠、茶叶、芋头粉等核心原材料需要从中国订货，采购周期较长且交货时间存在不确定性。一旦库存耗尽，可能直接影响产品正常出品。", actions: ["对长周期进口物料进行频繁库存监测。", "设置日常库存警戒标准，库存低于标准时及时联系供应商订货。", "结合物料消耗速度和采购周期提前安排补货。"] },
];
function NumberedList({items}:{items:readonly string[]}) { return <ol className="oolong-numbered">{items.map(item=><li key={item}>{item}</li>)}</ol>; }
export default function OolongProject() { return <div className="oolong-detail">
<section><h4>项目背景</h4><p>{background}</p><div className="oolong-stats">{[["10,000", "SEK：日均交易额"],["120 杯", "日均饮品出品量"],["38+", "经营商品种类"],["50+", "原材料及经营物料种类"]].map(([value,label])=><p key={label}><strong>{value}</strong><br/>{label}{label==="经营商品种类"&&<small>（30+ 饮料、6 种甜品、2 种定食）</small>}</p>)}</div></section>
<section><h4>项目目标</h4><NumberedList items={objectives}/></section>
<section><h4>我的职责与工作内容</h4><NumberedList items={["独立管理 50 余种原材料及经营物料，通过人工盘点和门店库存管理系统记录库存，跟踪日常消耗与库存变化并判断补货需求。", "根据库存情况制定采购需求，独立对接供应商下单，沟通商品规格、采购数量及交货时间，并跟进配送与到货情况。", "结合物料消耗速度、库存水平、保质期及采购周期制定差异化补货安排，重点监测长周期进口原材料，并协调处理缺货、配送延迟和货物短缺等异常，提前应对节假日供应中断。"]}/></section>
<section><h4>代表性案例</h4><div className="oolong-cases">{cases.map((item,i)=><article key={item.title}><h5>{i+1}. {item.title}</h5><p><strong>业务挑战：</strong>{item.challenge}</p><h6>应对策略与具体行动</h6><NumberedList items={item.actions}/></article>)}</div></section>
</div> }
