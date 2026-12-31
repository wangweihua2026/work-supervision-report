// 生产各部门月度阶段性个人工作总结模板 —— 声明式建表规格
const BLUE = "4472C4";
const DARK = "2F5597";
const INPUT = "FFF9DB";
const CALC = "F2F2F2";
const REVIEW = "FCE4D6";
const NOTE = "EDF3FB";
const RED = "9C0006";

const styles = {
  title:    { bold: true, size: 16, color: "FFFFFF", fill: DARK, align: "center", valign: "center", border: "thin" },
  sec:      { bold: true, size: 11, color: "FFFFFF", fill: BLUE, align: "left", valign: "center", border: "thin" },
  th:       { bold: true, size: 10, color: "FFFFFF", fill: BLUE, align: "center", valign: "center", wrap: true, border: "thin" },
  label:    { bold: true, size: 10, fill: NOTE, align: "center", valign: "center", wrap: true, border: "thin" },
  input:    { size: 10, fill: INPUT, align: "left", valign: "center", wrap: true, border: "thin" },
  inputC:   { size: 10, fill: INPUT, align: "center", valign: "center", wrap: true, border: "thin" },
  calc:     { size: 10, fill: CALC, align: "center", valign: "center", wrap: true, border: "thin" },
  calcN:    { size: 10, fill: CALC, align: "center", valign: "center", wrap: true, border: "thin", format: "0.00" },
  calcR:    { size: 10, fill: CALC, align: "right", valign: "center", wrap: true, border: "thin", format: "0.00%" },
  rev:      { size: 10, fill: REVIEW, align: "left", valign: "center", wrap: true, border: "thin" },
  revC:     { size: 10, fill: REVIEW, align: "center", valign: "center", wrap: true, border: "thin" },
  txt:      { size: 10, align: "left", valign: "center", wrap: true, border: "thin" },
  txtC:     { size: 10, align: "center", valign: "center", wrap: true, border: "thin" },
  note:     { size: 10, color: "595959", fill: NOTE, align: "left", valign: "center", wrap: true, border: "thin" },
  sumL:     { bold: true, size: 10, fill: DARK, color: "FFFFFF", align: "center", valign: "center", border: "thin" },
  sumV:     { bold: true, size: 10, fill: CALC, align: "center", valign: "center", border: "thin" },
  warn:     { bold: true, size: 10, color: RED, fill: "FFF2F0", align: "left", valign: "center", wrap: true, border: "thin" },
  pct:      { format: "0.00%" },
  num:      { format: "0.00" },
};

function fillRow(cols, style) {
  return Array.from({ length: cols }, () => ({ v: null, style }));
}
function mergeLine(range, text, style, cols) {
  const row = Array.from({ length: cols }, () => ({ v: null, style }));
  row[0] = { v: text, style };
  return row;
}

// ---------- 考核指标定义（依据源表 12.20 各 sheet 提取的 10 项指标及比重） ----------
const LEADER_ITEMS = [
  { name: "设备异常工时(10h)",     target: 10,   dir: "下降为好", w: 10, rule: "设备异常工时≤10h；超限扣固定分值（O列，留空按J5）", eFormula: null },
  { name: "问题解决及时率(1)",     target: 1,    dir: "上升为好", w: 8,  rule: "及时解决数/异常总数，达1为满分", eFormula: null },
  { name: "设备正常运转率(1)",     target: 1,    dir: "上升为好", w: 10, rule: "正常运转工时/计划工时，达1为满分", eFormula: null },
  { name: "品质事故发生频次(0次)", target: 0,    dir: "零目标",   w: 10, rule: "0次达标；发生事故扣固定分值（O列，留空按J5）", eFormula: null },
  { name: "人工成本控制工时(按原值)", target: null, dir: "下降为好", w: 15, rule: "按原值口径：目标值D自动=上阶段工时基数E；本阶段填实际工时，≤上阶段达标，超限扣固定分值（O列，留空按J5）", eFormula: '=IF($F$5="","",$F$5)', dFromPrev: true },
  { name: "工伤事故频次(0/事故)",  target: 0,    dir: "零目标",   w: 10, rule: "0事故达标；发生工伤扣固定分值（O列，留空按J5）", eFormula: null },
  { name: "部门月度个人工作综合评价", target: 1,  dir: "上升为好", w: 8,  rule: "主管每月一次对部门负责人进行月度综合评价；达标为1、未达标按实际评价比率(0~1)填写", eFormula: null },
  { name: "现场工作异常督导次数(阶段天数×30%)", target: null, dir: "上升为好", w: 15, rule: "按原值口径：目标值D自动=阶段天数N4×30%次（1-20日=6次，21-31日=3~3.3次）；本阶段填督导次数，≥目标达标，未达标扣固定分值", eFormula: '=IF($N$4="","",$N$4*30%)', dFromPrev: true },
  { name: "学习与工作总结达成率(1)", target: 1,  dir: "上升为好", w: 8,  rule: "按计划完成学习与总结的项数/应完成项数", eFormula: null },
  { name: "现场辅材及值班异常督导频率",       target: 1,  dir: "下降为好", w: 6,  rule: "每月只允许上级督导 1 次（硬性，与阶段天数无关），超过 1 次扣分", eFormula: null },
];

const MONITOR_ITEMS = [
  { name: "生产异常工时(3h)",       target: 3,    dir: "下降为好", w: 10, rule: "本班生产异常工时≤3h；超限扣固定分值（O列，留空按J5）", eFormula: null },
  { name: "学习与工作总结达成率(1)", target: 1,   dir: "上升为好", w: 8,  rule: "按计划完成学习与总结的项数/应完成项数", eFormula: null },
  { name: "交接班事项达成率(1)",     target: 1,   dir: "上升为好", w: 10, rule: "交接班事项完成数/应交代数", eFormula: null },
  { name: "拿单与接单材料核实达成率(1)", target: 1, dir: "上升为好", w: 10, rule: "核实无误单数/拿单总数（部分历史表称「拿单作业程序达成率」，需统一）", eFormula: null },
  { name: "工伤事故频次(0/事故)",    target: 0,   dir: "零目标",   w: 15, rule: "0事故达标；发生工伤扣固定分值（O列，留空按J5）", eFormula: null },
  { name: "人工成本控制工时(按原值)", target: null, dir: "下降为好", w: 10, rule: "按原值口径：目标值D自动=上阶段工时基数E；本阶段填实际工时，≤上阶段达标，超限扣固定分值（O列，留空按J5）", eFormula: '=IF($F$5="","",$F$5)', dFromPrev: true },
  { name: "员工流失人数(按原值·人)", target: null, dir: "下降为好", w: 8,  rule: "按原值口径：目标值D自动=阶段天数N4×3%人（1-20日=0.6人，21-31日=0.30~0.33人）；本阶段填离职人数，0人达标、≥1人未达标扣固定分值", eFormula: '=IF($N$4="","",$N$4*3%)', dFromPrev: true },
  { name: "品质事故发生频次(0次)",   target: 0,   dir: "零目标",   w: 15, rule: "0次达标；发生事故扣固定分值（O列，留空按J5）", eFormula: null },
  { name: "客户投诉频次(1/次)",      target: 1,   dir: "下降为好", w: 8,  rule: "源表标注「1/次」，暂按≤1次判定，需确认是否为0次", eFormula: null },
  { name: "现场辅材及值班异常督导频率",       target: 1,  dir: "下降为好", w: 6,  rule: "每月只允许上级督导 1 次（硬性，与阶段天数无关），超过 1 次扣分", eFormula: null },
];

const PERSONS = [
  { name: "瞿计永", dept: "生产部", post: "生产部负责人", group: "生产部", machines: "全部机台", type: "leader" },
  { name: "文旭旭", dept: "B班:所属机台（1.2.6.7）", post: "大班长", group: "B班", machines: "1.2.6.7", type: "monitor" },
  { name: "程子勇", dept: "B班:所属机台（3.5.8.9.10）", post: "大班长", group: "B班", machines: "3.5.8.9.10", type: "monitor" },
  { name: "赵保慧", dept: "A班:所属机台（3.5.8.9.10）", post: "大班长", group: "A班", machines: "3.5.8.9.10", type: "monitor" },
  { name: "陈廷涛", dept: "A班:所属机台（1.2.6.7）", post: "大班长", group: "A班", machines: "1.2.6.7", type: "monitor" },
];

function buildTemplate(name, title, items, dailyHours, shifts, person) {
  const rows = [];
  const N = 15;

  // 第1行 标题
  rows.push(mergeLine("A1:O1", title, "title", N));
  // 第2行 填报信息
  const r2 = fillRow(N, "label");
  r2[0] = { v: "汇报部门", style: "label" };
  r2[1] = { v: person.dept, style: "input" };
  r2[2] = { v: "填报人", style: "label" };
  r2[3] = { v: person.name, style: "input" };
  r2[4] = { v: "岗位", style: "label" };
  r2[5] = { v: person.post, style: "input" };
  r2[6] = { v: "阶段周期", style: "label" };
  r2[7] = { v: null, style: "input" };
  r2[8] = { v: "填报日期", style: "label" };
  r2[9] = { v: null, style: "input" };
  r2[10] = { v: "颜色说明", style: "label" };
  r2[11] = { v: "浅黄=部门责任人填写｜浅灰=自动公式勿覆盖｜浅橙=审核人设定扣分与审核结论", style: "note" };
  rows.push(r2);

  // 第3行 区块一
  rows.push(mergeLine("A3:O3", "一、机台人数与工时基数", "sec", N));
  // 第4行 机台人数 10 格 + 合计 + 阶段天数
  const r4 = fillRow(N, "inputC");
  r4[0] = { v: "机台人数(1-10)", style: "label" };
  for (let i = 1; i <= 10; i++) r4[i] = { v: null, style: "inputC" };
  r4[11] = { f: '=IF(COUNT(B4:K4)=0,"",SUM(B4:K4))', style: "calc" }; // L4 合计人数
  r4[12] = { v: "阶段天数(天)", style: "label" };
  r4[13] = { v: 20, style: "inputC" }; // N4 默认1-20日=20天；21-31日按当月实际填10或11
  rows.push(r4);

  // 第5行 工时参数 + 当期工时基数（按当月用工成本每期核定）+ 自动计分参数
  const r5 = fillRow(N, "label");
  r5[0] = { v: "每日工时(h)", style: "label" };
  r5[1] = { v: dailyHours, style: "inputC" }; // B5
  r5[2] = { v: "班次数", style: "label" };
  r5[3] = { v: shifts, style: "inputC" };     // D5
  r5[4] = { v: "当期工时基数(核定)", style: "label" };
  r5[5] = { v: null, style: "inputC" }; // F5 每月用工成本变动，每期按当期核定填写；参考值=L4*N4*B5*D5
  r5[6] = { v: "达标得分率", style: "label" };
  r5[7] = { v: 1, style: "revC", format: "0%" }; // H5 达标得分率参数（审核人设定，默认100%）
  r5[8] = { v: "默认固定扣分(分)", style: "label" };
  r5[9] = { v: 2, style: "revC", format: "0.00" }; // J5 未达标默认固定扣分（审核人设定，默认2分），O列可逐项覆盖
  r5[10] = { v: "每月1-20日、21-31日两次考核；用工成本每月变动，每期按当期核定填写 F5（参考=机台人数合计L4×阶段天数N4×每日工时B5×班次数D5），E12/D12自动跟随。达标得满分；未达标扣固定分值（O列优先，留空按J5），扣完为止。", style: "note" }; // K5:O5
  rows.push(r5);

  // 第6行 区块二
  rows.push(mergeLine("A6:O6", "二、个人指标达成与考核评分（10项）", "sec", N));
  // 第7行 表头
  rows.push([
    "序号", "工作总结项目", "主要考核指标", "部门目标值", "上阶段数据", "本阶段数据",
    "达成状况(自动)", "判定方向", "考核比重", "每项分值(自动)", "各项得分(自动)", "是否达标(自动)", "备注", "考核细则说明", "固定扣分(审核设定)"
  ].map(t => ({ v: t, style: "th" })));

  // 第8-17行 10项指标
  items.forEach((it, idx) => {
    const r = 8 + idx;
    let gFormula;
    if (it.dir === "上升为好") {
      gFormula = `=IF(OR(D${r}="",D${r}=0,F${r}=""),"",(F${r}-D${r})/D${r})`;
    } else if (it.dir === "下降为好") {
      gFormula = `=IF(OR(D${r}="",D${r}=0,F${r}=""),"",(D${r}-F${r})/D${r})`;
    } else {
      gFormula = `=IF(F${r}="","",F${r})`;
    }
    let lFormula;
    if (it.dir === "上升为好") {
      lFormula = `=IF(OR(D${r}="",F${r}=""),"",IF(F${r}>=D${r},"达标","未达标"))`;
    } else {
      lFormula = `=IF(OR(D${r}="",F${r}=""),"",IF(F${r}<=D${r},"达标","未达标"))`;
    }
    const row = fillRow(N, "input");
    row[0] = { v: idx + 1, style: "txtC" };
    row[1] = { v: idx === 0 ? "个人指标达成情况总结" : null, style: "label" }; // B8:B17 合并区（考核项已移至C列主要考核指标）
    row[2] = { v: it.name, style: "input" }; // C列主要考核指标：固定考核项（纯文本，可手动改写）
    row[3] = it.dFromPrev
      ? { f: `=IF(E${r}="","",E${r})`, style: "calc", format: it.dir === "零目标" ? "0" : "0.00" }
      : { v: it.target, style: "inputC", format: it.dir === "零目标" ? "0" : "0.00" };
    row[4] = it.eFormula ? { f: it.eFormula, style: "calc" } : { v: null, style: "inputC" };
    row[5] = { v: null, style: "inputC" };
    row[6] = { f: gFormula, style: it.dir === "零目标" ? "calc" : "calcR" };
    row[7] = { v: it.dir, style: "txtC" };
    row[8] = { v: it.w, style: "inputC" };
    row[9] = { f: `=IF(OR($J$18="",I${r}=""),"",I${r}*$J$18)`, style: "calc" };
    // 自动计分：达标得满分×达标得分率；未达标扣固定分值（O列优先，空则按J5默认），扣完为止下限0
    const kFormula = `=IF(OR($H$5="",J${r}="",F${r}=""),"",IF(L${r}="达标",J${r}*$H$5,IF(J${r}*$H$5-IF(O${r}="",$J$5,O${r})<=0,0,J${r}*$H$5-IF(O${r}="",$J$5,O${r}))))`;
    row[10] = { f: kFormula, style: "calcN" };
    row[11] = { f: lFormula, style: "calc" };
    row[12] = { v: null, style: "input" };
    row[13] = { v: it.rule, style: "note" };
    row[14] = { v: null, style: "revC", format: "0.00" }; // O列 审核人逐项设定固定扣分(分)，留空用J5
    rows.push(row);
  });

  // 第18行 汇总
  const r18 = fillRow(N, "sumV");
  r18[0] = { v: "汇总与校验", style: "sumL" };
  r18[1] = { v: "总分值", style: "label" };
  r18[2] = { v: 50, style: "inputC" };                                   // C18 总分值参数
  r18[3] = { f: "=COUNT(A8:A17)", style: "sumV" };                       // D18 项数
  r18[4] = { v: "比重合计", style: "label" };
  r18[5] = { f: "=SUM(I8:I17)", style: "sumV" };                         // F18 比重合计
  r18[6] = { v: "分值合计", style: "label" };
  r18[7] = { f: "=SUM(J8:J17)", style: "sumV" };                         // H18 分值合计
  r18[8] = { v: "每分值", style: "label" };
  r18[9] = { f: '=IF(OR(F18="",F18=0),"",C18/F18)', style: "sumV" };    // J18 每分值=0.5
  r18[10] = { v: "实际考核总分", style: "label" };
  r18[11] = { f: "=SUM(K8:K17)", style: "sumV" };                        // L18 实际考核总分
  r18[12] = { v: "得分率", style: "label" };
  r18[13] = { f: '=IF(OR(H18="",H18=0),"",L18/H18)', style: "calcR" };  // N18 得分率
  rows.push(r18);

  // 第19行 自动校验
  const r19 = fillRow(N, "txtC");
  r19[0] = { v: "自动校验", style: "label" };
  r19[1] = { v: "项数", style: "txtC" };
  r19[2] = { f: '=IF(D18=10,"正常","异常")', style: "calc" };
  r19[3] = { v: "比重", style: "txtC" };
  r19[4] = { f: '=IF(F18=100,"正常","异常")', style: "calc" };
  r19[5] = { v: "分值合计", style: "txtC" };
  r19[6] = { f: '=IF(H18=C18,"正常","异常")', style: "calc" };
  r19[7] = { v: "打分范围", style: "txtC" };
  r19[8] = { f: '=IF(AND(L18>=0,L18<=H18),"正常","异常")', style: "calc" };
  r19[9] = { v: "最后得分", style: "label" };
  r19[10] = { f: "=L18", style: "sumV" };                                // K19
  r19[11] = { v: "达标项数", style: "label" };
  r19[12] = { f: '=COUNTIF(L8:L17,"达标")', style: "calc" };
  r19[13] = { v: "项 / 共10项", style: "txtC" };
  rows.push(r19);

  // 第20-21行 细则与口径说明
  rows.push(mergeLine("A20:O20", "自动计分规则：10项考核、比重合计100、总分50分；每项分值=比重×0.5。达标得「每项分值×H5达标得分率(默认100%)」满分；未达标扣固定分值——审核人按该项 O 列「固定扣分(审核设定)」逐项设定，O 列留空则按 J5「默认固定扣分(分，默认2分)」扣减，扣完为止（下限0、上限每项分值）。各项得分由K8:K17自动生成，总分与最后得分自动汇总。按原值口径项（人工成本控制工时、员工流失人数、现场异常督导次数）目标值D自动引用E列上阶段基准，责任人只需填F列本阶段实际值。", "note", N));
  rows.push(mergeLine("A21:O21", "填报与审核分工：考核周期每月两次（1-20日、21-31日），H2 下拉选择阶段周期，N4 填当期实际天数（20或10/11）；用工成本按月变动，F5 当期工时基数由审核人按当月核定，责任人只填浅黄格（机台人数、阶段天数、本阶段数据、自评意见、总结与计划），浅灰格自动计算勿覆盖（含按原值口径自动引用的目标值D列）、浅橙格由审核人设定扣分与填写审核结论。", "note", N));

  // 第22-24行 三、重点工作总结
  rows.push(mergeLine("A22:O22", "三、本阶段重点工作总结（异常问题描述 + 改善措施）", "sec", N));
  const r23 = fillRow(N, "input");
  r23[0] = { v: "异常问题描述", style: "label" };
  rows.push(r23);
  const r24 = fillRow(N, "input");
  r24[0] = { v: "改善措施及落实", style: "label" };
  rows.push(r24);

  // 第25-29行 四、主要问题点
  rows.push(mergeLine("A25:O25", "四、本阶段工作主要问题点", "sec", N));
  const r26 = fillRow(N, "th");
  r26[0] = { v: "序号", style: "th" };
  r26[1] = { v: "主要问题点描述", style: "th" };
  rows.push(r26);
  for (let i = 0; i < 3; i++) {
    const row = fillRow(N, "input");
    row[0] = { v: i + 1, style: "txtC" };
    rows.push(row);
  }

  // 第30-34行 五、下阶段工作计划
  rows.push(mergeLine("A30:O30", "五、下阶段工作计划", "sec", N));
  const r31 = fillRow(N, "th");
  r31[0] = { v: "序号", style: "th" };
  r31[1] = { v: "计划周期", style: "th" };
  r31[2] = { v: "工作计划内容", style: "th" };
  r31[8] = { v: "责任人", style: "th" };
  r31[9] = { v: "截止时间", style: "th" };
  r31[10] = { v: "监督人", style: "th" };
  rows.push(r31);
  for (let i = 0; i < 3; i++) {
    const row = fillRow(N, "input");
    row[0] = { v: i + 1, style: "txtC" };
    rows.push(row);
  }

  // 第35-37行 六、审核栏
  rows.push(mergeLine("A35:O35", "六、审核栏（审核人填写｜审核结论请在 K36 下拉选择：通过 / 退回 / 需补充说明）", "sec", N));
  const r36 = fillRow(N, "rev");
  r36[0] = { v: "自评意见", style: "label" };
  for (let i = 1; i <= 6; i++) r36[i] = { v: null, style: "input" }; // B36:G36 责任人自评
  r36[7] = { v: "审核得分确认", style: "label" };
  r36[8] = { f: "=K19", style: "sumV" };
  r36[9] = { v: "审核结论", style: "label" };
  rows.push(r36);
  const r37 = fillRow(N, "rev");
  r37[0] = { v: "行政/主管评价", style: "label" };
  r37[7] = { v: "审核人签字", style: "label" };
  r37[9] = { v: "审核日期", style: "label" };
  rows.push(r37);

  // 第38-41行 七、月度例会汇报要点
  rows.push(mergeLine("A38:O38", "七、月度例会汇报要点（按本总结在例会上逐项汇报）", "sec", N));
  const meeting = [
    ["① 指标达成", "汇报10项考核最后得分、达标项数、未达标项及原因"],
    ["② 重点工作", "汇报本阶段异常问题描述、改善措施及落实结果"],
    ["③ 问题与计划", "汇报主要问题点、下阶段工作计划、责任人与需协调事项"],
  ];
  meeting.forEach(([k, v]) => {
    const row = fillRow(N, "txt");
    row[0] = { v: k, style: "label" };
    row[1] = { v: v, style: "txt" };
    rows.push(row);
  });

  // 第42-43行 八、本月个人实际得分核算（每月两次阶段考核平均）
  rows.push(mergeLine("A42:O42", "八、本月个人实际得分核算（每月1-20日、21-31日两次绩效总得分÷2）", "sec", N));
  const r43 = fillRow(N, "label");
  r43[0] = { v: "1-20日得分", style: "label" };
  r43[1] = { v: null, style: "inputC" }; // B43
  r43[3] = { v: "21-31日得分", style: "label" };
  r43[4] = { v: null, style: "inputC" }; // E43
  r43[6] = { v: "本月实际得分", style: "label" };
  r43[7] = { f: '=IF(OR(B43="",E43=""),"",(B43+E43)/2)', style: "sumV" }; // H43
  r43[9] = { v: "本表 K19 即本期绩效总得分；月底审核人把 1-20日、21-31日两次 K19 分别填入 B43、E43，H43 自动折算本月个人实际得分", style: "note" }; // J43:O43
  rows.push(r43);

  return {
    name,
    rows,
    styles,
    merges: [
      "A1:O1", "A3:O3", "A6:O6", "B8:B17", "K5:O5", "L2:O2", "A20:O20", "A21:O21",
      "B23:O23", "B24:O24", "A25:O25", "A30:O30", "A35:O35", "A38:O38",
      "B26:O26", "C31:H31", "K31:O31", "K36:O36", "A42:O42", "J43:O43"
    ],
    columns: {
      A: 15, B: 26, C: 28, D: 12, E: 13, F: 13, G: 13, H: 13,
      I: 12, J: 15, K: 12, L: 14, M: 14, N: 38, O: 16
    },
    rowHeights: { "1": 34, "2": 30, "7": 34, "8": 30, "9": 30, "10": 30, "11": 30, "12": 30, "13": 30, "14": 30, "15": 30, "16": 30, "17": 30, "18": 28, "19": 26, "22": 26, "25": 24, "30": 24, "35": 24, "38": 24, "42": 24 },
    validations: [
      { range: "H2", list: ["1-20日", "21-31日"] },
      { range: "H8:H17", list: ["下降为好", "上升为好", "零目标"] },
      { range: "K36", list: ["通过", "退回", "需补充说明"] },
    ],
    conditionalFormats: [
      { range: "L8:L17", op: "==", value: "达标", style: { fill: "#C6EFCE", color: "#006100" } },
      { range: "L8:L17", op: "==", value: "未达标", style: { fill: "#FFC7CE", color: "#9C0006" } },
    ],
    freeze: { rows: 7, cols: 0 },
  };
}

// ---------- 部门汇总与排名 sheet ----------
function buildSummary() {
  const rows = [];
  const N = 15;
  const A0 = 20; // 辅助区起始行
  const A1 = A0 + PERSONS.length - 1;
  const K = `$K$${A0}:$K$${A1}`;
  const L = `$L$${A0}:$L$${A1}`;
  rows.push(mergeLine("A1:N1", "生产部门月度阶段性个人考核汇总（5位责任人 · 按审核结论自动分组）", "title", N));
  rows.push(mergeLine("A2:N2", "本表供审核人汇总查看，责任人无需填写；5行按审核结论自动分组排列（通过→退回→需补充说明→未审核，组内按得分高到低）；数据自动取自5位责任人个人表，勿覆盖公式。每月两次阶段考核，月底把两期绩效总得分填入辅助区 M20:N24，本月个人实际得分自动=(1-20日+21-31日)÷2", "note", N));
  rows.push(mergeLine("A3:N3", "一、5位责任人考核得分汇总（按审核结论分组显示）", "sec", N));
  rows.push(["序号", "责任人", "班组", "所属机台", "岗位", "最后得分(自动)", "得分率(自动)", "达标项数(自动)", "审核结论", "得分排名(自动)", "审核结论分组(自动)", "1-20日得分", "21-31日得分", "本月实际得分(自动)"].map(t => ({ v: t, style: "th" })));
  for (let idx = 0; idx < PERSONS.length; idx++) {
    const r = 5 + idx;
    const m = `MATCH(A${r},${L},0)`;
    const row = fillRow(N, "txtC");
    row[0] = { v: idx + 1, style: "txtC" };
    row[1] = { f: `=INDEX($B$${A0}:$B$${A1},${m})`, style: "label" };
    row[2] = { f: `=INDEX($C$${A0}:$C$${A1},${m})`, style: "txtC" };
    row[3] = { f: `=INDEX($D$${A0}:$D$${A1},${m})`, style: "txtC" };
    row[4] = { f: `=INDEX($E$${A0}:$E$${A1},${m})`, style: "txtC" };
    row[5] = { f: `=INDEX($F$${A0}:$F$${A1},${m})`, style: "calcN" };
    row[6] = { f: `=INDEX($G$${A0}:$G$${A1},${m})`, style: "calcR" };
    row[7] = { f: `=INDEX($H$${A0}:$H$${A1},${m})`, style: "calc" };
    row[8] = { f: `=INDEX($I$${A0}:$I$${A1},${m})`, style: "txtC" };
    row[9] = { f: `=IF(F${r}="","",COUNTIF($F$5:$F$9,">"&F${r})+1)`, style: "calc" };
    row[10] = { f: `=IF(I${r}="","未审核",I${r})`, style: "txtC" };
    row[11] = { f: `=IF(INDEX($M$${A0}:$M$${A1},${m})="","",INDEX($M$${A0}:$M$${A1},${m}))`, style: "calcN" };
    row[12] = { f: `=IF(INDEX($N$${A0}:$N$${A1},${m})="","",INDEX($N$${A0}:$N$${A1},${m}))`, style: "calcN" };
    row[13] = { f: `=IF(OR(L${r}="",M${r}=""),"",(L${r}+M${r})/2)`, style: "sumV" };
    rows.push(row);
  }
  const r10 = fillRow(N, "sumV");
  r10[0] = { v: "合计", style: "sumL" };
  r10[1] = { v: "5人总分", style: "label" };
  r10[5] = { f: "=SUM(F5:F9)", style: "sumV" };
  r10[6] = { v: "—", style: "sumV" };
  r10[7] = { f: "=SUM(H5:H9)", style: "sumV" };
  r10[10] = { v: "满分250分", style: "txtC" };
  r10[11] = { f: '=IF(COUNT(L5:L9)=0,"",SUM(L5:L9))', style: "sumV" };
  r10[12] = { f: '=IF(COUNT(M5:M9)=0,"",SUM(M5:M9))', style: "sumV" };
  r10[13] = { f: '=IF(COUNT(N5:N9)=0,"",AVERAGE(N5:N9))', style: "sumV" };
  rows.push(r10);
  const r11 = fillRow(N, "sumV");
  r11[0] = { v: "平均", style: "sumL" };
  r11[1] = { v: "部门人均", style: "label" };
  r11[5] = { f: '=IF(COUNT(F5:F9)=0,"",AVERAGE(F5:F9))', style: "calcN" };
  r11[6] = { f: '=IF(COUNT(G5:G9)=0,"",AVERAGE(G5:G9))', style: "calcR" };
  r11[7] = { f: '=IF(COUNT(H5:H9)=0,"",AVERAGE(H5:H9))', style: "calcN" };
  r11[10] = { v: "人均达标项数", style: "txtC" };
  r11[11] = { f: '=IF(COUNT(L5:L9)=0,"",AVERAGE(L5:L9))', style: "calcN" };
  r11[12] = { f: '=IF(COUNT(M5:M9)=0,"",AVERAGE(M5:M9))', style: "calcN" };
  r11[13] = { f: '=IF(COUNT(N5:N9)=0,"",AVERAGE(N5:N9))', style: "calcN" };
  rows.push(r11);
  rows.push(Array.from({ length: N }, () => null)); // 第12行 留白

  rows.push(mergeLine("A13:N13", "二、月度例会汇报要点（部门）", "sec", N));
  [
    "① 分组与排名：按审核结论分组逐人汇报最后得分、得分率、达标项数与排名，重点点评未达标项。",
    "② 扣分核对：对超限扣分项核对 O 列固定扣分标准与实际情况，确认扣分依据。",
    "③ 改善与计划：结合各人「本阶段重点工作总结」「主要问题点」「下阶段工作计划」安排下阶段改善。",
  ].forEach(t => rows.push(mergeLine(null, t, "txt", N)));
  rows.push(Array.from({ length: N }, () => null)); // 第17行 留白

  rows.push(mergeLine("A18:O18", "三、自动分组排序辅助区（系统自动，请勿改动；M/N列由审核人填两期绩效总得分）", "sec", N));
  rows.push(["原序号", "责任人", "班组", "所属机台", "岗位", "最后得分", "得分率", "达标项数", "审核结论", "分组权重", "排序键", "分组位次", "1-20日得分(审核填)", "21-31日得分(审核填)", "本月实际得分(自动)"].map(t => ({ v: t, style: "th" })));
  PERSONS.forEach((p, idx) => {
    const r = A0 + idx;
    const sh = `个人-${p.name}`;
    const row = fillRow(N, "txtC");
    row[0] = { v: idx + 1, style: "txtC" };
    row[1] = { v: p.name, style: "label" };
    row[2] = { v: p.group, style: "txtC" };
    row[3] = { v: p.machines, style: "txtC" };
    row[4] = { v: p.post, style: "txtC" };
    row[5] = { f: `='${sh}'!K19`, style: "calcN" };
    row[6] = { f: `='${sh}'!N18`, style: "calcR" };
    row[7] = { f: `='${sh}'!M19`, style: "calc" };
    row[8] = { f: `=IF('${sh}'!K36="","",'${sh}'!K36)`, style: "txtC" };
    row[9] = { f: `=IF(I${r}="通过",1,IF(I${r}="退回",2,IF(I${r}="需补充说明",3,4)))`, style: "calc" };
    row[10] = { f: `=J${r}*100000+(1000-IF(F${r}="",0,F${r})*10)*10+A${r}`, style: "calcN" };
    row[11] = { f: `=RANK(K${r},${K},1)`, style: "calc" };
    row[12] = { v: null, style: "inputC" }; // M 1-20日得分，审核人填
    row[13] = { v: null, style: "inputC" }; // N 21-31日得分，审核人填
    row[14] = { f: `=IF(OR(M${r}="",N${r}=""),"",(M${r}+N${r})/2)`, style: "calcN" };
    rows.push(row);
  });

  return {
    name: "部门汇总与排名",
    rows,
    styles,
    merges: [
      "A1:N1", "A2:N2", "A3:N3", "A13:N13",
      "A14:N14", "A15:N15", "A16:N16", "A18:O18",
    ],
    columns: { A: 10, B: 14, C: 12, D: 18, E: 16, F: 16, G: 14, H: 14, I: 18, J: 14, K: 18, L: 14, M: 16, N: 17, O: 17 },
    rowHeights: { "1": 34, "2": 40, "4": 36, "10": 26, "11": 26, "13": 24, "18": 24 },
    freeze: { rows: 4, cols: 0 },
  };
}

// ---------- 说明与考核细则 sheet ----------
function buildGuide() {
  const rows = [];
  const N = 8;
  rows.push(mergeLine("A1:H1", "生产各部门月度阶段性个人工作总结 —— 填写说明与考核细则", "title", N));
  rows.push(mergeLine("A2:H2", "5位责任人：瞿计永（生产部负责人）、文旭旭/程子勇（B班大班长）、赵保慧/陈廷涛（A班大班长）｜按阶段填报审核｜月度例会按总结汇报", "note", N));

  rows.push(Array.from({ length: N }, () => null)); // 第3行 留白
  rows.push(mergeLine("A4:H4", "一、使用说明", "sec", N));
  const notes = [
    "1. 下发：工作簿含5张独立个人表（个人-瞿计永/文旭旭/程子勇/赵保慧/陈廷涛）与1张「部门汇总与排名」表；把对应个人表单独复制发给本人填报，每人每阶段一份，勿改动公式单元格。C列「主要考核指标」为固定的10项考核项目（纯文本、非公式）；后期考核项目如需调整，直接手动改写该列文字即可，自动算分公式不受影响。",
    "2. 颜色：浅黄=部门责任人填写（人数、指标数据、自评意见、总结与计划）；浅灰=自动公式（按原值口径自动引用的目标值D列、达成状况、每项分值、各项得分、总分、达标判定，勿覆盖）；浅橙=审核人填写/设定（H5、J5、O列固定扣分、审核得分确认、审核结论、评价、签字）。",
    "3. 流程：5位责任人各自填本人浅黄格 → 提交审核 → 审核人核对数据、设定/确认 O 列固定扣分并填写审核结论 → 「部门汇总与排名」自动汇总并按审核结论分组分行（通过/退回/需补充说明/未审核，组内按得分降序）→ 月度例会按汇报要点逐项汇报。",
    "4. 周期与参数：每月两次考核（1-20日、21-31日），H2 选择阶段周期、N4 填当期天数（21或10/11）；B5 每日工时、D5 班次数、L4 机台人数合计为工时基数参考参数，因每月用工成本变动，F5「当期工时基数」由审核人每期按当月实际核定填写（参考值=L4×N4×B5×D5），第12行人工成本控制工时目标值 D/E 自动跟随；计分参数 H5（达标得分率，默认100%）、J5（默认固定扣分，默认2分）、O8:O17（逐项固定扣分，留空则用J5）均由审核人设定。",
    "5. 自动计分与月度折算：10项比重合计100，总分50分，每项分值=比重×0.5；达标得「每项分值×H5」满分，未达标扣固定分值（优先取该项O列，留空取J5默认2分），扣完为止（下限0、上限每项分值）；最后得分(K19)=本期绩效总得分。每月1-20日、21-31日两次阶段考核，月底本月个人实际得分＝（1-20日绩效总得分＋21-31日绩效总得分）÷2；个人表第43行 B43/E43 填两期得分后 H43 自动折算，部门汇总表辅助区 M20:N24 按固定人填两期得分后 O 列与第5~9行 N 列自动折算（随审核结论分组同步重排）。",
    "6. 校验：第19行自动校验项数、比重、分值合计与打分范围，四项均应显示「正常」；否则说明有人改动了比重或分值。",
  ];
  notes.forEach(t => rows.push(mergeLine(null, t, "txt", N)));

  rows.push(Array.from({ length: N }, () => null)); // 第11行 留白
  rows.push(mergeLine("A12:H12", "二、考核细则与分值对照（黄色为责任人填报，橙色为审核人设定，灰色为公式）", "sec", N));
  const rParam = fillRow(N, "label");
  rParam[0] = { v: "考核总项数", style: "label" };
  rParam[1] = { v: 10, style: "inputC" };
  rParam[2] = { v: "总比重", style: "label" };
  rParam[3] = { v: 100, style: "inputC" };
  rParam[4] = { v: "总分值", style: "label" };
  rParam[5] = { v: 50, style: "inputC" };
  rParam[6] = { v: "每分值", style: "label" };
  rParam[7] = { f: '=IF(OR(D13="",D13=0),"",F13/D13)', style: "sumV" }; // H13 = 0.5
  rows.push(rParam);

  // 第14行表头
  rows.push(["序号", "生产部（瞿工）考核项目", "比重", "每项分值", "大班长考核项目", "比重", "每项分值", "口径/说明"].map(t => ({ v: t, style: "th" })));

  for (let i = 0; i < 10; i++) {
    const r = 15 + i;
    const a = LEADER_ITEMS[i], b = MONITOR_ITEMS[i];
    rows.push([
      { v: i + 1, style: "txtC" },
      { v: a.name, style: "txt" },
      { v: a.w, style: "inputC" },
      { f: `=IF(OR($H$13="",C${r}=""),"",C${r}*$H$13)`, style: "calc" },
      { v: b.name, style: "txt" },
      { v: b.w, style: "inputC" },
      { f: `=IF(OR($H$13="",F${r}=""),"",F${r}*$H$13)`, style: "calc" },
      { v: a.dir + "；" + b.dir, style: "note" },
    ]);
  }
  rows.push([
    { v: "合计", style: "sumL" },
    { v: "10项", style: "sumV" },
    { f: "=SUM(C15:C24)", style: "sumV" },
    { f: "=SUM(D15:D24)", style: "sumV" },
    { v: "10项", style: "sumV" },
    { f: "=SUM(F15:F24)", style: "sumV" },
    { f: "=SUM(G15:G24)", style: "sumV" },
    { v: "比重100、总分50、每分值0.5", style: "sumV" },
  ]);

  rows.push(Array.from({ length: N }, () => null)); // 第26行 留白
  rows.push(mergeLine("A27:H27", "三、模板内自动公式清单", "sec", N));
  const formulaNotes = [
    "L4 =IF(COUNT(B4:K4)=0,\"\",SUM(B4:K4)) ：10台机人数合计，未填时留空。",
    "F5「当期工时基数(核定)」：浅黄输入格，每月用工成本变动，每期由审核人按当月实际核定（参考=L4×N4×B5×D5）；E12=IF($F$5=\"\",\"\",$F$5)，D12=IF(E12=\"\",\"\",E12)，换期只需改 F5，人工成本控制工时目标值即自动更新。",
    "G8:G17 达成状况：上升为好=(F-D)/D；下降为好=(D-F)/D；零目标=F；均带空值与除零保护。按原值口径三项（人工成本控制工时、员工流失人数、现场异常督导次数）目标值D=IF(E=\"\",\"\",E) 自动引用上阶段基准（当期工时基数F5 / 阶段天数×3%人 / 阶段天数×30%次），责任人只填F列本阶段实际值。",
    "L8:L17 是否达标：上升为好判 F>=D，其余判 F<=D，空值留空。",
    "J8:J17 =IF(OR($J$18=\"\",I8=\"\"),\"\",I8*$J$18) ：每项分值=考核比重×每分值；H5 达标得分率、J5 默认固定扣分、O8:O17 逐项固定扣分为自动计分参数。",
    "K8:K17 各项得分(自动)：达标=J×H5；未达标=J×H5-IF(O=\"\",$J$5,O)，结果小于0则取0；F18 比重合计；H18 分值合计；J18 每分值；L18 实际考核总分；N18 得分率；K19 最后得分；I36 审核得分确认。部门汇总表通过第20~24行辅助区读取5人 K19/N18/M19/K36，按审核结论分组（通过1→退回2→需补充说明3→未审核4，组内按得分降序）计算排序键与位次，第5~9行用 INDEX/MATCH 按位次动态分行显示；J5:J9 为得分排名，K5:K9 为审核结论分组标签，合计/平均行自动汇总。月度折算：个人表 H43=IF(OR(B43=\"\",E43=\"\"),\"\",(B43+E43)/2)；汇总表辅助区 M20:N24 由审核人填两期绩效总得分，O20:O24=(M+N)/2，主表 L5:N9 按分组位次 INDEX/MATCH 取出并自动算 N5:N9=(L+M)/2。",
  ];
  formulaNotes.forEach(t => rows.push(mergeLine(null, t, "txt", N)));

  rows.push(Array.from({ length: N }, () => null)); // 第34行 留白
  rows.push(mergeLine("A35:H35", "四、审核与月度例会汇报流程", "sec", N));
  [
    "① 填报：每月 1-20日、21-31日两次考核，每期结束后按模板填报，包含指标数据、重点总结、问题点、下阶段计划。",
    "② 审核：审核人按当月用工成本核定 F5 当期工时基数、核对责任人填报数据与自动达标判定，设定/确认固定扣分标准（J5 默认、O 列逐项），各项得分与总分自动重算，再填写审核结论、评价与签字；责任人无需也不会接触浅橙格。",
    "③ 例会：按「七、月度例会汇报要点」依次汇报指标达成、重点工作、问题与下阶段计划。",
    "④ 留存：审核通过的版本单独归档，作为下阶段「上阶段数据」的依据。",
  ].forEach(t => rows.push(mergeLine(null, t, "txt", N)));

  rows.push(Array.from({ length: N }, () => null)); // 第40行 留白
  rows.push(mergeLine("A41:H41", "五、源表检查发现的待确认事项（未自行编造规则，请确认后我再调整模板）", "sec", N));
  const pending = [
    "1. 自动计分已改为「超限按固定分值扣」：达标得满分，未达标扣固定分值（审核人设定，默认 J5=2分，可在 O8:O17 逐项设定）。源表无「各指标超限扣几分」明文规则，请确认默认2分及逐项扣分标准；给我具体数字即可预置到 O 列，责任人填报时无需设定扣分。",
    "2. 分值制口径冲突：源表P4写「总分50分」，另有表头写「总分值100分、总比重50」，4月P4写「总分100分」 → 模板按与公式一致的50分制。",
    "3. 源表N列「10月综合得分」及 N14=SUM(N4:N13)/2 沿用至12月且恒为0、/2含义不明 → 模板已取消，改「最后得分=实际考核总分」。",
    "4. 【已确认·每月变动】工时基数：源表生产部=人数×2×20=1160、大班长=应数×20=240/280；因每月用工成本变动，模板 F5 改为每期核定输入（参考=L4×N4×B5×D5），不再锁死固定基数。",
    "5. 【已确认·按原值口径】人工成本控制工时：源表D列1/0.1并非比率目标，E列为上阶段工时基数，F列为实际工时；模板D列自动=当期工时基数E(=F5)，判F<=E达标，超限按固定扣分。",
    "6. 【已确认·按原值口径】员工流失人数：模板D列自动=阶段天数N4×3%人（1-20日=0.6人、21-31日=0.30~0.33人），判F<=D达标（0人达标）；现场异常督导次数D列自动=阶段天数×30%次（1-20日=6次、21-31日=3~3.3次），上升为好、F>=D达标。",
    "7. 达成状况G列公式方向不统一且有除零风险 → 模板统一为容错变化率，方向由「判定方向」列指定。",
    "8. 大班长第4项名称差异：「拿单与接单材料核实达成率」vs「拿单作业程序达成率」 → 模板取多数名称，请统一。",
    "9. 客户投诉频次目标：源表写「1/次」 → 模板暂按≤1次判定，请确认是否应为0次。",
    "10. 总分位置与审核签批：源表总分写在第4行、评价散落 → 模板统一在汇总行与审核栏给出，签批流程请确认。",
  ];
  pending.forEach(t => rows.push(mergeLine(null, t, "warn", N)));

  return {
    name: "填写说明与考核细则",
    rows,
    styles,
    merges: [
      "A1:H1", "A2:H2", "A4:H4", "A12:H12", "A27:H27", "A35:H35", "A41:H41",
      ...[5, 6, 7, 8, 9, 10].map(r => `A${r}:H${r}`),
      ...[28, 29, 30, 31, 32, 33].map(r => `A${r}:H${r}`),
      ...[36, 37, 38, 39].map(r => `A${r}:H${r}`),
      ...[42, 43, 44, 45, 46, 47, 48, 49, 50, 51].map(r => `A${r}:H${r}`),
    ],
    columns: { A: 12, B: 30, C: 12, D: 14, E: 30, F: 12, G: 14, H: 34 },
    rowHeights: { "1": 36, "2": 24, "14": 30 },
    freeze: { rows: 2, cols: 0 },
  };
}

export default {
  sheets: [
    buildGuide(),
    buildSummary(),
    ...PERSONS.map(p => p.type === "leader"
      ? buildTemplate(`个人-${p.name}`, `生产各部门月度阶段性个人工作总结（${p.name} · 生产部负责人）`, LEADER_ITEMS, 2, 1, p)
      : buildTemplate(`个人-${p.name}`, `生产各部门月度阶段性个人工作总结（${p.name} · ${p.group}大班长）`, MONITOR_ITEMS, 1, 1, p)),
  ],
};
