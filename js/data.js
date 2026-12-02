/* ============================================================
   计量经济学基础理论与应用 —— 课程内容数据
   素材来源：资料库中庞洪伟老师《计量经济学基础理论与应用》
   第1—11章课件（PDF/PPTX）与配套练习与参考答案（DOCX）
   ============================================================ */

const COURSE = {
  title: '计量经济学基础理论与应用',
  teacher: '庞洪伟',
  school: '西藏大学',
  authors: '巩艳红、庞洪伟',
  publisher: '西南交通大学出版社',
  courseLevel: '西藏自治区一流课程《计量经济学》',
  subtitle: '一流课程配套教材辅助教学网站 · 按章节自学',
  chapters: [

    /* ---------------- 第一章 ---------------- */
    {
      id: 1,
      title: 'Stata基础',
      icon: '▤',
      desc: '工欲善其事：导入数据、保存数据、生成统计量，把 Stata 用起来。',
      tags: ['数据输入', '描述统计', 'tsset / xtset'],
      sourceTitle: '第一章 Stata基础.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/Zl4EWDtBnRB22JFekRFe4X',
      practiceTitle: '第一章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/z9LLVB9F449F0be47Om9it',
      goals: [
        '会用 4 种方式把数据读入 Stata：手动录入、复制粘贴、import、use/sysuse',
        '会用 save 命令保存数据，并理解 replace 的作用',
        '会用 summarize / describe 快速查看数据',
        '会对时间序列和面板数据分别声明 tsset 与 xtset'
      ],
      sections: [
        {
          title: '1.1 数据输入的四种方式',
          body: `
            <p>Stata 读入数据主要有四条路径，按数据来源选择即可：</p>
            <div class="grid2">
              <div class="mini-card"><b>① 手动录入</b><p>变量少时，用 <code>input</code> 从键盘输入，<code>end</code> 结束。</p></div>
              <div class="mini-card"><b>② 复制粘贴</b><p>从 Excel / txt 复制，粘贴到数据编辑器；首行可作变量名。</p></div>
              <div class="mini-card"><b>③ 导入外部文件</b><p><code>import excel</code>、<code>insheet</code>、<code>infile</code> 等。</p></div>
              <div class="mini-card"><b>④ 调用已有数据</b><p><code>use</code> 本地 dta、<code>sysuse</code> 自带数据、<code>webuse</code> 官网数据。</p></div>
            </div>
            <pre><code>clear
input x y z
1 2 3
4 5 6
7 8 9
end
save mydata, replace
use mydata, clear

import excel N1.xls, clear firstrow
use gdp_China.dta, clear
sysuse auto.dta, clear
webuse lifeexp, clear</code></pre>
            <div class="callout tip"><b>提示</b>　<code>import excel ... firstrow</code> 把第一行当作变量名；不加则会把第一行当作数据。<code>help infile</code> 可查看命令手册。</div>
          `
        },
        {
          title: '1.2 数据存储与导出',
          body: `
            <p>输入 Excel 数据后，建议另存为 Stata 的 <code>.dta</code> 格式方便下次使用。</p>
            <pre><code>import excel N1.xls, clear firstrow
save N1.dta, replace    // 已存在则替换，避免 "file already exists" 报错</code></pre>
            <div class="callout warn"><b>易错点</b>　重复运行 <code>save N1.dta</code> 会提示文件已存在、新数据无法保存。养成加 <code>replace</code> 的习惯。</div>
          `
        },
        {
          title: '1.3 快速生成基本统计量',
          body: `
            <p><code>summarize</code> 给出样本量、均值、标准误、最小值和最大值；<code>describe</code> 查看变量结构。</p>
            <pre><code>sysuse auto, clear
summarize            // 全部变量
summarize price mpg  // 指定变量
describe             // 变量类型与标签</code></pre>
            <table>
              <tr><th>Variable</th><th>Obs</th><th>Mean</th><th>Std. dev.</th><th>Min</th><th>Max</th></tr>
              <tr><td>price</td><td>74</td><td>6165.257</td><td>2949.496</td><td>3291</td><td>15906</td></tr>
              <tr><td>mpg</td><td>74</td><td>21.2973</td><td>5.785503</td><td>12</td><td>41</td></tr>
              <tr><td>weight</td><td>74</td><td>3019.459</td><td>777.1936</td><td>1760</td><td>4840</td></tr>
            </table>
            <p class="muted">示例为课件中 auto.dta 数据的描述统计结果。</p>
          `
        },
        {
          title: '1.4 时间序列与面板数据的声明',
          body: `
            <p>使用时间序列或面板数据前，必须先告诉 Stata 时间结构，否则滞后算子 <code>L.</code>、差分算子 <code>D.</code> 无法使用。</p>
            <pre><code>tsset year          // 时间序列：声明时间变量
xtset province year // 面板数据：声明个体变量与时间变量</code></pre>
            <div class="callout tip"><b>衔接</b>　第 5、8 章的动态模型、第 10 章的面板模型都依赖这里的声明，务必先做。</div>
          `
        }
      ],
      exercises: [
        { q: '要把第一行是变量名的 Excel 表 N1.xls 读入 Stata，应写哪条命令？', a: '<code>import excel N1.xls, clear firstrow</code>。<code>firstrow</code> 表示把第一行作为变量名；不加则第一行被当作数据。' },
        { q: '反复运行 <code>save N1.dta</code> 报 "file already exists" 怎么办？', a: '加上 <code>replace</code> 选项：<code>save N1.dta, replace</code>。文件不存在则保存，存在则替换。' },
        { q: '调用 Stata 软件自带的案例数据 auto.dta，用什么命令？', a: '<code>sysuse auto.dta, clear</code>。若想查看自带数据详情，可用 <code>help dta_examples</code>。' },
        { q: '想快速查看 price 和 mpg 两个变量的样本量、均值、最小值、最大值，用什么命令？', a: '<code>summarize price mpg</code>（可简写为 <code>sum price mpg</code>）。' },
        { q: '面板数据中声明个体变量为 province、时间变量为 year 的命令是什么？', a: '<code>xtset province year</code>。时间序列数据则用 <code>tsset year</code>。' }
      ],
      checklist: [
        '能根据数据来源选择合适的数据输入命令',
        '能用 save 与 replace 正确保存数据',
        '能用 summarize / describe 查看数据结构与统计量',
        '能对时间序列与面板数据分别声明 tsset 与 xtset'
      ],
      practiceQuestions: [
        '用 input 命令录入三个变量 x、y、z 的 3 组数据，保存为 mydata.dta 后重新调入内存，写出完整命令。',
        '把第一行为变量名的 Excel 表 N1.xls 读入 Stata，并说明 firstrow 选项的作用。',
        '用 sysuse auto, clear 调入汽车数据，分别用 describe、list、summarize 查看数据结构、前 5 个观测和基本统计量。',
        '用 histogram 和 kdensity 绘制 wage 的直方图与核密度图，并对 wage 取对数后重画，比较分布形态的变化。',
        '用 graph save 保存四幅图形，再用 graph combine 以两行两列合并，写出命令。',
        '打开 do 文档编辑器有哪两种方式？如何用 Ctrl+D 执行选中的代码？'
      ],
      practiceHints: [
        '先 clear 清空内存；input x y z 后按行写数据，end 结束；保存用 save mydata, replace 避免已存在报错；再用 use mydata, clear 调回。',
        'import excel 后加 firstrow 才会把第一行识别为变量名；不加则第一行会被当作一条观测值。',
        'describe 看变量类型与标签；list gear_ratio in 1/5 看前五个观测；summarize 给出样本量、均值、标准差、最小值和最大值。',
        '先对 wage 画 histogram 与 kdensity；再 gen ln_wage=ln(wage) 后重画，观察右偏是否改善。图形可用 graph save 保存。',
        '每画一幅就用 graph save 文件名, replace 存成 .gph；最后 graph combine 文件1 文件2 文件3 文件4, rows(2) 合并。',
        '命令窗口输入 doedit 打开空白 do 文档，doedit 文件名.do 打开已有文件；选中代码后按 Ctrl+D 执行。'
      ],
      stataApplications: [
        {
          title: '手动录入并保存数据',
          desc: '用 input 从键盘录入三变量数据，保存后重新调入内存。',
          code: 'clear\ninput x y z\n1 2 3\n4 5 6\n7 8 9\nend\nsave mydata, replace\nuse mydata, clear'
        },
        {
          title: '导入 Excel 并生成描述统计',
          desc: '把第一行作变量名的 Excel 表读入，查看数据结构与基本统计量。',
          code: 'import excel N1.xls, clear firstrow\ndescribe\nsummarize\nlist in 1/5'
        },
        {
          title: '声明面板与时间序列结构',
          desc: '用 tsset 声明时间变量、xtset 声明个体与时间变量，为滞后与面板命令做准备。',
          code: 'tsset year\nxtset province year'
        }
      ]
    },

    /* ---------------- 第二章 ---------------- */
    {
      id: 2,
      title: '简单线性回归模型',
      icon: '◩',
      desc: '从 OLS 出发：系数怎么估、拟合好不好、检验怎么做、预测怎么用。',
      tags: ['OLS', 'R²', 't / F 检验', '预测'],
      sourceTitle: '第二章 简单线性回归模型.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/KWHEYm6lOiFr1Rjap8okzR',
      practiceTitle: '第二章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/JuELGyhxvv1XgaVCno0AYH',
      goals: [
        '区分相关分析与回归分析、总体回归函数与样本回归函数',
        '理解 OLS 原理与高斯—马尔可夫定理（BLUE）',
        '会分解 TSS = ESS + RSS 并解释 R²',
        '会做 t 检验、F 检验，区分平均值预测与个别值预测'
      ],
      sections: [
        {
          title: '2.1 回归分析的基本概念',
          body: `
            <p><b>相关分析 vs 回归分析：</b>相关分析对称地度量 X 与 Y 的线性关联程度；回归分析区分被解释变量 Y 与解释变量 X，可用于预测，且斜率不必然具有因果含义。</p>
            <p><b>总体回归函数（PRF）与样本回归函数（SRF）：</b></p>
            <div class="math">E(Yᵢ | Xᵢ) = β₁ + β₂Xᵢ　　Yᵢ = β₁ + β₂Xᵢ + uᵢ</div>
            <div class="math">Ŷᵢ = β̂₁ + β̂₂Xᵢ　　eᵢ = Yᵢ − Ŷᵢ</div>
            <p><b>扰动项 u 与残差 e：</b>u 是总体中不可观测的随机误差；e 是样本估计后 Y 与拟合值之差，可观测。二者不能等同。</p>
            <div class="callout warn"><b>易错点</b>　计量经济学中"线性回归"主要指<b>对参数线性</b>，不要求变量本身一次方。例如 Y = β₁ + β₂lnX + u 仍是对参数线性的回归模型。</div>
          `
        },
        {
          title: '2.2 OLS 原理与估计量性质',
          body: `
            <p>OLS 通过最小化残差平方和确定参数：min Σeᵢ² = min Σ(Yᵢ − β̂₁ − β̂₂Xᵢ)²。</p>
            <div class="math">β̂₂ = Σ(Xᵢ−X̄)(Yᵢ−Ȳ) / Σ(Xᵢ−X̄)² = Σxᵢyᵢ / Σxᵢ²</div>
            <div class="math">β̂₁ = Ȳ − β̂₂X̄</div>
            <p><b>OLS 回归线的样本性质：</b>回归线通过样本均值点 (X̄, Ȳ)；拟合值均值等于实际 Y 均值；残差均值为零；拟合值与残差不相关；解释变量与残差不相关。</p>
            <p>在经典假定下，OLS 估计量具有<b>最佳线性无偏估计量（BLUE）</b>性质，即高斯—马尔可夫定理。</p>
            <div class="callout tip"><b>为什么要平方？</b>残差简单求和会因正负相抵而失去信息；平方后各残差同向累加，且数学上便于求导。但也要注意：平方使大残差被赋予更大权重。</div>
          `
        },
        {
          title: '2.3 拟合优度：TSS、ESS、RSS 与 R²',
          body: `
            <table>
              <tr><th>指标</th><th>定义</th><th>解释</th></tr>
              <tr><td>TSS</td><td>Σ(Yᵢ−Ȳ)²</td><td>总离差平方和，反映 Y 的总变差</td></tr>
              <tr><td>ESS</td><td>Σ(Ŷᵢ−Ȳ)²</td><td>回归平方和，模型解释的变差</td></tr>
              <tr><td>RSS</td><td>Σ(Yᵢ−Ŷᵢ)² = Σeᵢ²</td><td>残差平方和，未解释的变差</td></tr>
              <tr><td>R²</td><td>ESS/TSS = 1 − RSS/TSS</td><td>模型对 Y 总变差的解释比例</td></tr>
            </table>
            <p>含截距的简单线性回归中 <b>TSS = ESS + RSS</b>，且 <b>R² = r²</b>（r 为 X 与 Y 的相关系数，可正可负；R² 无方向信息）。</p>
            <div class="callout warn"><b>别过度解读 R²</b>　R² 高只说明样本拟合程度高，不能据此判断因果关系、模型设定是否正确或预测是否可靠。</div>
          `
        },
        {
          title: '2.4 系数检验与预测',
          body: `
            <div class="math">t = (β̂ⱼ − βⱼ₀) / SE(β̂ⱼ)　　95% CI = β̂ⱼ ± t临界值 · SE(β̂ⱼ)</div>
            <p><b>P 值：</b>原假设成立时，观察到当前或更极端检验统计量的概率；P &lt; α 时拒绝原假设。</p>
            <p><b>t 检验与 F 检验：</b>简单回归只有一个解释变量时，对 H₀: β₂ = 0 的双侧 t 检验与整体 F 检验等价，<b>F = t²</b>。</p>
            <div class="math">SE(均值预测) = σ̂·√[1/n + (X_f−X̄)²/Σxᵢ²]</div>
            <div class="math">SE(个别预测) = σ̂·√[1 + 1/n + (X_f−X̄)²/Σxᵢ²]</div>
            <div class="callout tip"><b>预测适用条件</b>　预测期经济结构与样本期无明显变化、模型关系保持稳定、参数基本不变、解释变量预测值已知或可合理预测。X_f 远离样本均值时，预测区间变宽，外推风险增大。</div>
          `
        },
        {
          title: '2.5 本章核心公式速查',
          body: `
            <pre><code>PRF:  E(Y_i|X_i) = b1 + b2*X_i ;  Y_i = b1 + b2*X_i + u_i
SRF:  Yhat_i = b1hat + b2hat*X_i ; e_i = Y_i - Yhat_i

OLS:  b2hat = sum(x_i*y_i)/sum(x_i^2) ; b1hat = Ybar - b2hat*Xbar
拟合: TSS = ESS + RSS ; R2 = ESS/TSS = 1 - RSS/TSS
检验: t = (bhat_j - b_j0)/SE(bhat_j)
      F(1,n-2) = t^2                 (简单回归)
预测: Yhat_f = b1hat + b2hat*X_f
      SE(mean)     = sigmahat*sqrt[1/n + (X_f-Xbar)^2/sum(x_i^2)]
      SE(individual)= sigmahat*sqrt[1+1/n + (X_f-Xbar)^2/sum(x_i^2)]</code></pre>
          `
        }
      ],
      exercises: [
        { q: '相关分析与回归分析有哪些区别？', a: '从三方面看：①研究目的——相关分析度量关联程度，回归分析刻画 Y 对 X 的依赖关系并用于预测；②变量处理——相关分析对称处理 X、Y，回归区分被解释变量与解释变量；③预测——相关分析不直接给出预测方程，回归可据此预测。' },
        { q: '随机扰动项 u 与样本残差 e 有何区别？', a: 'u 是总体回归函数中不可观测的随机误差，反映未纳入因素与随机性；e 是样本估计后实际值与拟合值之差，可计算。二者不能等同，e 只是 u 的样本对应量。' },
        { q: '写出简单线性回归的五项经典假定。', a: '①零均值：E(uᵢ|Xᵢ)=0；②同方差：Var(uᵢ|Xᵢ)=σ²；③无自相关：Cov(uᵢ,uⱼ|X)=0 (i≠j)；④解释变量与扰动项不相关；⑤正态性：uᵢ|Xᵢ ~ N(0,σ²)（用于小样本精确推断）。' },
        { q: '什么是 BLUE？高斯—马尔可夫定理说明什么？', a: 'BLUE 是最佳线性无偏估计量（Best Linear Unbiased Estimator）。在经典假定（线性、随机抽样、无完全共线、零条件均值、同方差）下，OLS 估计量在所有线性无偏估计量中方差最小。' },
        { q: 'TSS、ESS、RSS 的关系是什么？R² 如何计算？', a: '含截距的简单线性回归中 TSS = ESS + RSS；R² = ESS/TSS = 1 − RSS/TSS，表示模型解释的 Y 样本总变差比例，取值通常在 0 与 1 之间。' },
        { q: '简单回归中 R² 与相关系数 r 有什么关系？', a: '含截距时 R² = r²。r 度量 X 与 Y 线性相关的方向和程度，取值 −1 到 1，有正负号；R² 没有方向信息，取值 0 到 1。' },
        { q: '为什么个别值预测区间通常比平均值预测区间更宽？', a: '平均值预测只考虑估计回归函数的抽样误差（SE 中无常数 1）；个别值预测还要加上个体随机扰动 u 的波动（SE 根号内多一个 1），因此方差更大、区间更宽。' },
        { q: '计算题：n=11，X̄=519.8，Ȳ=217.82，ΣXi²=3,134,543，ΣXiYi=1,296,836，ΣYi²=539,512。求回归方程、R² 与 RSS。', a: 'Sxx = ΣXi²−nX̄² = 162,430.56；Sxy = ΣXiYi−nX̄Ȳ = 51,384.804；TSS = ΣYi²−nȲ² = 17,610.9236。β̂₂ = Sxy/Sxx ≈ 0.316349，β̂₁ = Ȳ−β̂₂X̄ ≈ 53.3816，故 Ŷ = 53.3816 + 0.316349X。ESS = β̂₂·Sxy ≈ 16,255.550，RSS = TSS−ESS ≈ 1,355.374，R² ≈ 0.92304。' },
        { q: '计算题：16 家公司每股账面价值 X 与当年红利 Y，得 Ŷ = 0.479775 + 0.072876X，R² ≈ 0.50119。解释斜率含义，并预测账面价值 20.25 元时的红利。', a: '斜率 0.072876 表示每股账面价值每增加 1 元，拟合的当年红利平均增加约 0.0729 元。代入 X=20.25：Ŷ = 0.479775 + 0.072876×20.25 ≈ 1.9555 元。' },
        { q: '使用回归模型做样本外预测，需要满足哪些前提？', a: '预测期经济结构与样本期无明显变化；模型设定关系保持稳定；参数在预测期基本不变；解释变量预测值已知或可合理预测。且不宜把 X_f 设得远离样本范围，否则区间变宽、外推风险大。' }
      ],
      checklist: [
        '能区分相关分析与回归分析、PRF 与 SRF、u 与 e',
        '能写出 OLS 估计式并解释其样本性质与 BLUE 含义',
        '能计算 TSS、ESS、RSS 与 R² 并正确解读',
        '能做 t 检验与 F 检验，说明 P 值含义',
        '能区分平均值预测与个别值预测，判断预测的适用条件'
      ],
      practiceQuestions: [
        '概念理解：从研究目的、变量处理方式和能否预测三个方面，说明相关分析与回归分析的区别。',
        '概念理解：写出简单线性回归的 PRF 与 SRF，说明随机扰动项 u 与样本残差 e 的区别。',
        '计算题：已知 n=11、X̄=519.8、Ȳ=217.82、ΣXi²=3134543、ΣXiYi=1296836、ΣYi²=539512，求回归方程、TSS、ESS、RSS 与 R²。',
        '案例操作：用 10 户家庭收入与消费数据，绘制散点图和拟合线，估计 OLS 回归并解释系数、标准误、t 值、P 值、R² 与 F 统计量。',
        '案例操作：用 2021 年 31 个地区截面数据，做相关分析、回归估计，并解释斜率系数的经济意义与统计显著性。',
        '预测题：某回归得 Ŷ=352+0.53X，当 X=6000 时计算点预测，并说明平均值置信区间与个别值预测区间的区别。'
      ],
      practiceHints: [
        '从三个角度切入：相关分析对称处理 X 与 Y；回归分析区分被解释变量与解释变量，并可据此预测。想想「谁影响谁」。',
        'PRF 是总体条件均值加不可观测扰动 u；SRF 是样本拟合值加可计算残差 e。e 是 u 的样本对应量，二者不能等同。',
        '先算 Sxx=ΣXi²−nX̄²、Sxy=ΣXiYi−nX̄Ȳ、TSS=ΣYi²−nȲ²；再 β̂₂=Sxy/Sxx、β̂₁=Ȳ−β̂₂X̄，ESS=β̂₂·Sxy，R²=ESS/TSS。',
        '先画散点图与拟合线看形态；reg Y X 后读 Coefficient 看经济意义，读 Std. err./t/P 看显著性，R² 看拟合，F 看整体。',
        '先 corr 与 twoway scatter 加 lfit 看关系；再 regress Y X。解释斜率时强调「X 增加 1 元，Y 平均变化多少」，并区分统计显著与经济意义。',
        '点预测直接代入 Ŷ=352+0.53×6000；平均值区间用 predict ..., stdp，个别值区间用 stdf，后者含个体扰动所以更宽。'
      ],
      stataApplications: [
        {
          title: '家庭收入与消费支出的简单线性回归',
          desc: '录入 10 户家庭数据，画散点图与拟合线，估计回归并解释系数与检验结果。',
          code: 'clear all\ninput X Y\n1000 888\n1500 1121\n2000 1340\n2500 1650\n3000 2179\n3500 2210\n4000 2398\n4500 2650\n5000 3021\n5500 3288\nend\nlabel variable X "家庭月可支配收入（元）"\nlabel variable Y "家庭月消费支出（元）"\ntwoway (scatter Y X) (lfit Y X)\nregress Y X\npredict yhat, xb\npredict ehat, resid\ntest X\nrvfplot, yline(0)'
        },
        {
          title: '平均值预测与个别值预测',
          desc: '在回归后增加两个预测点，分别计算平均值置信区间与个别值预测区间。',
          code: 'regress Y X\nset obs 33\nreplace X = 6000 in 33\npredict yhat_new, xb\npredict se_mean, stdp\npredict se_ind, stdf\nscalar tcrit = invttail(e(df_r), 0.025)\ngen mean_lb = yhat_new - tcrit*se_mean\ngen mean_ub = yhat_new + tcrit*se_mean\ngen indiv_lb = yhat_new - tcrit*se_ind\ngen indiv_ub = yhat_new + tcrit*se_ind'
        },
        {
          title: '地区截面数据的回归分析',
          desc: '用 2021 年 31 个地区收入与消费数据，完成相关分析、回归估计与结果报告。',
          code: 'describe\nsummarize Y X\ncorr Y X\nregress Y X\ntest X\nlincom X\ndisplay "R-squared = " e(r2)\ndisplay "F statistic = " e(F)'
        }
      ]
    },

    /* ---------------- 第三章 ---------------- */
    {
      id: 3,
      title: '多元线性回归模型',
      icon: '◫',
      desc: '控制其他变量之后，X 的"净影响"怎么估？偏回归系数、矩阵 OLS 与 F/t 检验。',
      tags: ['偏回归系数', '矩阵OLS', '调整R²', 'F检验'],
      sourceTitle: '第三章 多元线性回归模型.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/jLd2RZmdLq5E0thrvVAbb7',
      practiceTitle: '第三章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/P2Jb7AsUVhuhpk8WIp0cjv',
      goals: [
        '解释偏回归系数的"其他变量保持不变"含义',
        '写出 Y = Xβ + U 的矩阵形式并理解 β̂ = (X′X)⁻¹X′Y',
        '区分 R² 与调整 R²，正确解释整体 F 检验与个别 t 检验',
        '会做点预测与区间预测，评价回归结果的局限'
      ],
      sections: [
        {
          title: '3.1 多元模型与偏回归系数',
          body: `
            <div class="math">Yᵢ = β₁ + β₂X₂ᵢ + β₃X₃ᵢ + … + βₖXₖᵢ + uᵢ</div>
            <div class="math">E(Yᵢ | X₂ᵢ,…,Xₖᵢ) = β₁ + β₂X₂ᵢ + … + βₖXₖᵢ</div>
            <p><b>偏回归系数</b> βⱼ 表示：在其他解释变量保持不变时，第 j 个解释变量增加 1 个单位，Y 的条件均值平均变化 βⱼ 个单位。多元回归的核心是"控制其他变量后的边际关系"。</p>
            <div class="callout tip"><b>参数线性举例</b>　Cobb-Douglas 生产函数 Y = AKᵅLᵝu 取对数得 lnY = lnA + αlnK + βlnL + lnu，对参数 lnA、α、β 仍是线性的。</div>
            <div class="callout warn"><b>易混</b>　简单回归中 X 与 Y 的相关关系不能直接等同于多元回归中 X₂ 的偏回归影响，因为简单回归没有控制其他同时影响 Y 的变量。</div>
          `
        },
        {
          title: '3.2 矩阵形式与 OLS 估计',
          body: `
            <p>模型写作 <b>Y = Xβ + U</b>：Y 为 n×1 观测向量；X 为 n×k 数据矩阵（第一列通常是全 1 的截距项）；β 为 k×1 参数向量；U 为 n×1 扰动向量。</p>
            <div class="math">β̂ = (X′X)⁻¹X′Y　　正规方程：X′e = 0</div>
            <p>推导：最小化 S(β̂) = (Y−Xβ̂)′(Y−Xβ̂)，对 β̂ 求一阶条件得 X′(Y−Xβ̂)=0，即 X′e = 0，整理得 X′Xβ̂ = X′Y。若 X 满列秩，即得估计式。</p>
            <div class="callout warn"><b>完全多重共线性</b>　某解释变量可由其他变量精确线性表示，导致 X 列不满秩、X′X 不可逆、参数无法唯一识别。高度相关但不完全共线时 OLS 仍可算，但标准误会变大、系数不稳定。</div>
          `
        },
        {
          title: '3.3 OLS 性质与方差',
          body: `
            <div class="math">Var(β̂ | X) = σ²(X′X)⁻¹　　σ̂² = RSS / (n − k)</div>
            <p>系数标准误 SE(β̂ⱼ) = √[σ̂²·cⱼⱼ]，既取决于残差方差 σ²，也取决于解释变量矩阵 (X′X)⁻¹——变量越分散、相互相关性越低，标准误越小。</p>
            <p><b>为什么除以 n−k 而不是 n？</b>估计 k 个参数消耗了 k 个自由度，用 RSS/(n−k) 才能得到 σ² 的无偏估计。</p>
          `
        },
        {
          title: '3.4 拟合优度与假设检验',
          body: `
            <div class="math">Adjusted R² = 1 − (1 − R²)·(n−1)/(n−k)</div>
            <div class="math">整体 F：H₀: β₂ = β₃ = … = βₖ = 0　　F = [R²/(k−1)] / [(1−R²)/(n−k)]</div>
            <div class="math">个别 t：H₀: βⱼ = 0　　t = β̂ⱼ / SE(β̂ⱼ)</div>
            <p>增加解释变量后 R² <b>不会下降</b>（OLS 性质），而调整 R² 可能因惩罚变量个数而下降，因此比较不同变量个数的模型时应关注调整 R²。</p>
            <div class="callout warn"><b>重点</b>　整体 F 检验显著，<b>不意味着</b>所有解释变量的 t 检验都显著。例如 X₁ 与 X₂ 高度相关时，F 显著但两个 t 都可能不显著。</div>
          `
        },
        {
          title: '3.5 核心公式速查',
          body: `
            <pre><code>Y = X*b + U ; E(Y|X) = X*b ; Yhat = X*bhat ; e = Y - Yhat
bhat = inv(X'X)*X'Y ; X'e = 0
Var(bhat|X) = sigma^2*inv(X'X) ; sigmahat^2 = RSS/(n-k)
R2 = ESS/TSS ; Adj_R2 = 1-(1-R2)*(n-1)/(n-k)
F = [ESS/(k-1)]/[RSS/(n-k)] = [R2/(k-1)]/[(1-R2)/(n-k)]
t = bhat_j / SE(bhat_j)
Yhat_f = X_f*bhat
SE(mean) = sigmahat*sqrt[X_f*inv(X'X)*X_f']
SE(individual) = sigmahat*sqrt[1 + X_f*inv(X'X)*X_f']</code></pre>
          `
        }
      ],
      exercises: [
        { q: '在 Y = β₁ + β₂X₂ + β₃X₃ + u 中，β₂ 表示什么？为什么解释时要强调 X₃ 不变？', a: 'β₂ 表示在 X₃ 保持不变时，X₂ 增加 1 个单位，Y 的条件均值平均变化 β₂ 个单位。若 X₃ 变化，Y 的变化还包含 β₃ 的贡献，不控制就无法分离 X₂ 的"净影响"。' },
        { q: '多元回归中的"线性"指对变量线性还是对参数线性？举例说明。', a: '指对参数线性。如 Y = β₁ + β₂lnX + u，变量 X 以对数形式出现，但参数 β₁、β₂ 仍是线性进入，属于线性回归模型。' },
        { q: '写出 Y = Xβ + U 的矩阵形式并说明各矩阵维度。', a: 'Y 为 n×1 被解释变量向量；X 为 n×k 解释变量矩阵（首列全 1 为截距）；β 为 k×1 参数向量；U 为 n×1 扰动向量。' },
        { q: '什么是完全多重共线性？为什么导致 (X′X) 不可逆？', a: '某解释变量可由其他变量精确线性表示，使 X 列不满秩，X′X 奇异不可逆，OLS 参数无法唯一识别。高度相关但不完全共线时仍可估计，只是标准误变大、系数不稳定。' },
        { q: '为什么 σ̂² = RSS/(n−k) 而不是 RSS/n？', a: '估计 k 个参数消耗 k 个自由度，残差平方和只有 n−k 个自由度。除以 n−k 才能得到误差方差的无偏估计。' },
        { q: '为什么增加解释变量后 R² 不下降，而调整 R² 可能下降？', a: 'OLS 最小化 RSS，新增变量不会使 RSS 上升，故 R² 不下降；调整 R² 引入变量个数惩罚 (n−1)/(n−k)，当新增变量解释力不足时，惩罚超过拟合改善，调整 R² 会下降。' },
        { q: '整体 F 检验显著，是否意味着所有解释变量的 t 检验都显著？', a: '不一定。例如两个高度相关的解释变量联合起来对 Y 有显著解释力（F 显著），但各自单独贡献难以区分，t 检验都可能不显著。' },
        { q: '计算题：已知 n=15，Ȳ=367.693，X̄₁=402.760，X̄₂=8.0；S₁₁=84855.096，S₂₂=280000，S₁₂=4796，S₁y=74778.346，S₂y=4250.900，TSS=66042.260。求两个偏回归系数、截距、R² 与调整 R²。', a: 'D = S₁₁S₂₂−S₁₂² = 23,736,425,264。β̂₂ = (S₁yS₂₂−S₂yS₁₂)/D ≈ 0.8812426；β̂₃ = (S₂yS₁₁−S₁yS₁₂)/D ≈ 0.00008736；β̂₁ = Ȳ−β̂₂X̄₁−β̂₃X̄₂ ≈ 12.7630。ESS = β̂₂S₁y+β̂₃S₂y ≈ 65,898.237，RSS ≈ 144.023，R² ≈ 0.997819，调整 R² ≈ 0.997456。' },
        { q: '承上题：残差自由度是多少？X₂ 系数在 5% 水平显著吗？', a: '残差自由度 = n−k = 15−3 = 12。X₂（即 β₃）系数 0.00008736，标准误约 0.006550，t ≈ 0.013，远小于 5% 双侧临界值约 2.179，不显著。这说明在控制 X₁ 后 X₂ 几乎没有偏回归关系；整体显著不代表每个变量都显著。' },
        { q: '平均值区间预测与个别值预测区间有何区别？', a: '平均值预测针对 E(Y|X_f)，只含估计回归函数的抽样误差；个别值预测针对单个 Y_f，还要加上个体扰动 u_f 的方差，故 SE 根号内多一个 1，区间更宽。' }
      ],
      checklist: [
        '能写出多元回归模型并解释偏回归系数的条件含义',
        '能写出 Y = Xβ + U 及 β̂ = (X′X)⁻¹X′Y',
        '能解释无完全多重共线性假定与 BLUE 性质',
        '能计算 σ̂² = RSS/(n−k) 与系数标准误',
        '能区分 R² 与调整 R²、整体 F 与个别 t',
        '能从经济意义、统计意义和模型局限三方面评价回归结果'
      ],
      practiceQuestions: [
        '概念理解：写出多元回归模型，说明偏回归系数 β₂ 为什么必须强调「其他变量保持不变」。',
        '概念理解：写出 Y=Xβ+U 的矩阵形式，说明完全多重共线性为什么导致 (X′X) 不可逆。',
        '概念理解：为什么增加解释变量后 R² 不下降而调整 R² 可能下降？整体 F 显著是否意味着每个 t 都显著？',
        '计算与 Stata 应用题（入境旅游收入模型）：根据课件给出的回归方程、t 统计量、R²、F 和样本量，判断经济意义、个别显著性与整体显著性。',
        '计算与 Stata 应用题（汇总统计量）：已知 Y、X1、X2 的均值、离差平方和与离差乘积和，手工计算偏回归系数、截距、标准误、R² 与调整 R²。',
        '计算与 Stata 应用题（家庭书刊消费）：用 18 组样本数据估计多元回归，检验两个解释变量显著性并解释系数。',
        '计算与 Stata 应用题（中国税收增长综合题）：用 44 年数据完成设定、OLS 估计、F 检验、t 检验、预测与模型局限性讨论。'
      ],
      practiceHints: [
        'β₂ 是控制其他变量后的偏效应。想一想：如果 X₃ 同时变化，Y 的变化还能全部归因于 X₂ 吗？',
        '写出 X 的各列：若某列可由其余列精确线性表示，则秩小于 k，X′X 奇异不可逆。回想逆矩阵存在的条件。',
        '普通 R² 不惩罚变量个数，调整 R² 用 (n−1)/(n−k) 惩罚；F 检验全体斜率联合为零，t 检验单个。变量高度相关时可能 F 显著而 t 不显著。',
        '先看系数符号是否符合旅游收入理论；再看每个 t 的 P 值判断个别显著性，用 F 统计量与临界值判断整体显著性。',
        '设 S11、S22、S12、S1y、S2y，解二元正规方程得 β̂₂、β̂₃（分母 D=S11S22−S12²），再求截距、ESS、RSS、R²、调整 R² 与标准误。',
        'reg Y X1 X2 后读系数符号与 t 值；用「控制另一变量后，该变量增 1 单位，Y 平均变化多少」的句式解释偏回归系数。',
        '按设定→OLS 估计→整体 F 检验→个别 t 检验→预测→模型局限的顺序推进，每一步写清原假设、统计量和结论。'
      ],
      stataApplications: [
        {
          title: '多元回归估计与结果解读',
          desc: '估计多元模型，读取回归表并进行整体 F 检验与个别 t 检验。',
          code: 'regress Y X2 X3\ndisplay "Adj R2 = " e(r2_a)\ntest X2 X3\ntest X3\nlincom X2'
        },
        {
          title: '预测与残差分析',
          desc: '给定解释变量取值进行点预测，并保存拟合值与残差。',
          code: 'regress Y X2 X3\npredict yhat, xb\npredict resid1, resid\nlist Y X2 X3 yhat resid1 in 1/10'
        },
        {
          title: '中国税收增长案例综合流程',
          desc: '用 44 年时间序列数据完成设定、估计、检验、预测与模型局限讨论。',
          code: 'tsset year\nregress tax gdp expend price\ntest gdp expend price\nestat vif\npredict taxhat, xb\npredict e, resid'
        }
      ]
    },

    /* ---------------- 第四章 ---------------- */
    {
      id: 4,
      title: '违反经典假设处理',
      icon: '⚠',
      desc: '共线性、异方差、自相关：三种典型"病灶"的诊断与处方。',
      tags: ['多重共线性', '异方差', '自相关', '稳健标准误'],
      sourceTitle: '第四章 违反经典假设处理.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/ezEeZO8d6n8HXzj4JJIrBF',
      practiceTitle: '第四章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/pdrQJ6Wcn0ly81hmTK2cP4',
      goals: [
        '区分三类问题的作用对象、后果与诊断方法',
        '会计算 VIF 判断多重共线性，不机械删变量',
        '会用 G-Q / White / BP / Glejser 检验异方差并做 WLS 或稳健推断',
        '会用 DW / BG 检验自相关并做广义差分或 HAC 推断'
      ],
      sections: [
        {
          title: '4.1 三类问题总览',
          body: `
            <table>
              <tr><th>维度</th><th>多重共线性</th><th>异方差</th><th>自相关</th></tr>
              <tr><td>作用对象</td><td>解释变量之间</td><td>误差条件方差</td><td>不同期误差协方差</td></tr>
              <tr><td>典型特征</td><td>VIF 高、个别 t 不显著</td><td>残差离散随 X 变化</td><td>残差随时间持续或交替</td></tr>
              <tr><td>OLS 系数</td><td>不完全共线且外生时无偏</td><td>外生性成立时无偏</td><td>严格外生等成立时无偏</td></tr>
              <tr><td>主要后果</td><td>精度下降；完全共线不可识别</td><td>经典 SE 失效、效率下降</td><td>经典 SE 失效、效率下降</td></tr>
              <tr><td>主要诊断</td><td>相关矩阵、VIF</td><td>残差图、G-Q、White、BP、Glejser、ARCH</td><td>残差图、ACF/PACF、DW、BG</td></tr>
              <tr><td>处理方法</td><td>理论筛选、增信息、变换、先验约束</td><td>HC 稳健 SE、WLS、函数变换</td><td>动态设定、CO、PW、HAC</td></tr>
            </table>
          `
        },
        {
          title: '4.2 多重共线性',
          body: `
            <p><b>完全共线性</b>：Rank(X) &lt; k，X′X 不可逆，参数解不唯一。<b>不完全共线性</b>：解释变量间近似线性相关，仍可估计但缺乏精度。</p>
            <div class="math">VIFⱼ = 1 / (1 − Rⱼ²)　　容忍度 = 1 / VIF</div>
            <p>Rⱼ² 来自以 Xⱼ 为被解释变量、其余解释变量为解释变量的辅助回归。VIF ≥ 10 是经验警戒值，不是正式假设检验的临界值。</p>
            <div class="callout warn"><b>别机械删变量</b>　高 R² 但个别 t 不显著只是共线性线索，须结合 VIF 与经济背景。删去重要变量可能产生遗漏变量偏误。多变量线性组合也可能导致共线性，即使两两相关系数不高。</div>
          `
        },
        {
          title: '4.3 异方差及其处理',
          body: `
            <p>异方差违反同方差假定。若外生性仍成立，OLS 系数可无偏，但<b>常规方差公式失效</b>，标准误可能被高估或低估。</p>
            <div class="math">Var(β̂|X) = (X′X)⁻¹ X′ΩX (X′X)⁻¹</div>
            <p><b>主要检验：</b>G-Q（排序分组比较残差均方，F = RSS高/df高 ÷ RSS低/df低）；White（LM = nR²，含平方与交叉项）；BP（残差平方对变量或拟合值回归）；Glejser（残差绝对值对 X 回归）；ARCH（残差平方的滞后依赖）。</p>
            <div class="math">WLS：min Σwᵢeᵢ²，wᵢ ∝ 1/Var(uᵢ|X)</div>
            <p>若 Var(u|X) = σ²f(X)，则所有方程列除以 √f(X)，权重为 1/f(X)。</p>
            <div class="callout tip"><b>HC 稳健标准误</b>　<code>reg y x, vce(robust)</code> 在不改变系数的前提下给出异方差稳健的渐近推断。注意：稳健标准误不等于"消除异方差"，也不能修复内生性或函数形式错误。</div>
          `
        },
        {
          title: '4.4 自相关及其处理',
          body: `
            <p>自相关违反误差不相关性。AR(1)：uₜ = ρuₜ₋₁ + vₜ，|ρ| &lt; 1。</p>
            <div class="math">DW = Σ(eₜ−eₜ₋₁)² / Σeₜ² ≈ 2(1−ρ̂)</div>
            <p>DW 取值约 0 至 4，接近 2 表示无明显一阶自相关；但"接近 2"不是正式通过检验的充分条件，须与 dL、dU 比较。DW 有适用条件（含常数、无滞后因变量等），含滞后因变量时改用德宾 h 或 BG 检验。</p>
            <div class="math">广义差分：Yₜ − ρYₜ₋₁ = β₁(1−ρ) + β₂(Xₜ − ρXₜ₋₁) + vₜ</div>
            <p><b>BG 检验：</b>在原解释变量基础上加入 p 阶残差滞后做辅助回归，检验滞后残差系数联合为零。<b>CO</b> 丢弃首期，<b>PW</b> 首期所有列乘 √(1−ρ²)。<b>HAC</b>（Newey-West）同时处理异方差与序列相关的稳健推断。</p>
          `
        },
        {
          title: '4.5 诊断命令速查表',
          body: `
            <table>
              <tr><th>任务</th><th>Stata 命令</th><th>说明</th></tr>
              <tr><td>相关系数 / VIF</td><td><code>corr x1 x2</code> / <code>estat vif</code></td><td>OLS 后运行 VIF</td></tr>
              <tr><td>残差图</td><td><code>rvfplot, yline(0)</code></td><td>观察离散结构</td></tr>
              <tr><td>BP / White</td><td><code>estat hettest, iid</code> / <code>estat imtest, white</code></td><td>White 注意样本量</td></tr>
              <tr><td>G-Q / Glejser</td><td><code>sort x</code> 后分组 reg / <code>gen ae=abs(e); reg ae x</code></td><td>比较均方 / 绝对残差回归</td></tr>
              <tr><td>ARCH / DW / BG</td><td><code>estat archlm, lags(1)</code> / <code>estat dwatson</code> / <code>estat bgodfrey, lags(1)</code></td><td>ARCH 先 tsset</td></tr>
              <tr><td>稳健 SE</td><td><code>reg y x, vce(robust)</code></td><td>HC 类方差</td></tr>
              <tr><td>WLS / CO / PW / HAC</td><td><code>reg y x [aw=w]</code> / <code>prais y x, corc</code> / <code>prais y x</code> / <code>newey y x, lag(1)</code></td><td>按误差结构选择</td></tr>
            </table>
          `
        }
      ],
      exercises: [
        { q: '完全共线性与不完全共线性有何区别？哪个导致 OLS 解不唯一？', a: '完全共线性指某解释变量可由其他变量精确线性表示，rank(X)&lt;k、X′X 不可逆，参数不唯一；不完全共线性是近似线性关系，仍可估计但可能缺乏精度。只有完全共线性导致解不唯一。' },
        { q: '为什么共线性不必然使 OLS 产生偏误？高 R²、低 t 值能证明共线性吗？', a: '只要零条件均值等假定成立，不完全共线性不导致 OLS 系统偏误，只是方差变大。高 R² 低 t 值是线索但不是证明，须结合 VIF 和经济背景判断。' },
        { q: '某辅助回归 R² = 0.96，计算 VIF 与标准误膨胀倍数。', a: 'VIF = 1/(1−0.96) = 25。其他条件相同时，方差膨胀 25 倍，标准误膨胀 √25 = 5 倍。' },
        { q: '为什么不能只看两两相关系数，或机械删除 VIF 最大的变量？', a: '多个变量的线性组合可导致共线性，即使单个相关系数不高。删去重要变量可能产生遗漏变量偏误。应根据研究对象、理论依据与数据诊断综合选择。' },
        { q: '异方差与自相关分别违反哪个经典假定？经典标准误一定偏小吗？', a: '异方差违反同方差性，自相关违反误差不相关性。若外生性成立，OLS 系数仍可无偏，但常规方差公式失效，标准误可能被高估也可能被低估，并非一定偏小。' },
        { q: 'White 辅助回归含两个解释变量，完整平方与交叉项检验的自由度是多少？n=100、辅助 R²=0.15，做 5% 检验。', a: '含截距的完整辅助回归为 e² 对 X₁、X₂、X₁²、X₂²、X₁X₂，满秩时自由度 5。LM = nR² = 100×0.15 = 15，χ²(5) 的 5% 临界值为 11.070，15 > 11.070，拒绝同方差（P ≈ 0.0104）。' },
        { q: '若 Var(u|X) = σ²X（X>0），写出模型变换与 WLS 权重。', a: '方程两边（含截距列）都除以 √X，变换后误差 u/√X 为同方差。权重 w = 1/X，而不是 1/√X。' },
        { q: '比较 BP、White、G-Q、Glejser、ARCH 检验的思路。', a: 'BP 考察残差平方与指定变量或拟合值的关系；White 增加平方与交叉项；G-Q 对排序后两端组残差均方比较；Glejser 考察残差绝对值与变量的关系；ARCH 考察残差平方的滞后依赖。' },
        { q: '某模型 DW = 0.80，dL = 1.10，dU = 1.54，判断一阶自相关；若 DW = 1.35 呢？', a: 'DW = 0.80 &lt; dL = 1.10，拒绝无自相关，判定存在一阶正自相关。DW = 1.35 介于 dL 与 dU 之间，落入不可判定区，不能得出结论。DW 接近 2 不是正式通过检验的充分条件。' },
        { q: 'AR(1) 参数 ρ = 0.6，原模型截距 10、斜率 2，写出广义差分方程与 PW 首期变换。', a: '广义差分：Yₜ − 0.6Yₜ₋₁ = 4 + 2(Xₜ − 0.6Xₜ₋₁) + vₜ。PW 首期 Y、X、截距列都乘 √(1−0.36) = 0.8，即 0.8Y₁ = 10×0.8 + 2×0.8X₁ + 0.8u₁。' },
        { q: '为什么不能把异方差稳健标准误视为修正系数？它与 HAC 有何区别？', a: '稳健标准误只改变推断用的方差估计，不改变 OLS 系数本身，也不修复内生性或函数形式错误。HC 稳健方差处理异方差下的渐近推断；HAC 同时考虑异方差和一定形式的序列相关。' },
        { q: '模型修正完成后，应如何报告结论？', a: '报告基准模型、各项诊断的假设/统计量/自由度/P 值、处理方案及依据、修正后的系数和标准误、残差或诊断对照、样本与识别局限。不能以显著性提高或 R² 增加替代诊断。' }
      ],
      checklist: [
        '能说出三类问题的作用对象、后果与诊断方法',
        '能计算 VIF 并解释其含义，不机械删变量',
        '能写出常用异方差检验的思路与 WLS 权重',
        '能计算 DW 并判断自相关，知道 h 检验的适用条件',
        '能区分稳健标准误与系数修正，说明 HAC 的作用'
      ],
      practiceQuestions: [
        '补充概念题 5：完全共线性与不完全共线性有什么区别？何者导致 OLS 解不唯一？',
        '补充概念题 6：为什么共线性不必然使 OLS 产生偏误？高 R²、低 t 值能否证明共线性？',
        '补充计算题 7：某辅助回归 R²=0.96，计算 VIF 和标准误膨胀倍数。',
        '补充概念题 8：为什么不能只看两两相关系数或机械删除 VIF 最大的变量？',
        '补充概念题 9：异方差与自相关分别违反哪个经典假定？经典标准误一定偏小吗？',
        '补充计算题 10：White 辅助回归含两个解释变量时完整平方与交叉项检验自由度是多少？n=100、辅助 R²=0.15，作 5% 检验。',
        '补充计算题 11：若 Var(u|X)=σ²X（X>0），写出模型变换和 WLS 权重。',
        '补充概念题 12：比较 BP、White、G-Q、Glejser 及 ARCH 检验的思路。',
        '补充计算题 13：某模型 DW=0.80，dL=1.10，dU=1.54，判断一阶正自相关；若 DW=1.35 如何判断？',
        '补充计算题 14：若 AR(1) 参数 ρ=0.6，原模型截距为 10、斜率为 2，写出广义差分方程及 PW 首期变换。',
        '补充概念题 15：为什么不能将异方差稳健标准误视为修正系数？其与 HAC 有何区别？',
        '补充应用题 16：模型修正完成后，应如何报告结论？'
      ],
      practiceHints: [
        '完全共线是精确线性关系、秩小于 k；不完全共线是近似关系。只有完全共线会使参数解不唯一。',
        '共线性影响的是估计方差而非无偏性（零条件均值成立时）。高 R² 配低 t 只是线索，需要用 VIF 进一步确认。',
        'VIF=1/(1−R²)，把 0.96 代入；标准误膨胀倍数是 VIF 的平方根，不是 VIF 本身。',
        '多个变量的线性组合也可能造成共线，两两相关系数低不代表没有共线；删掉重要变量反而会引发遗漏变量偏误。',
        '异方差违反同方差假定，自相关违反误差不相关假定。外生性成立时系数仍无偏，但常规标准误可能被高估也可能被低估。',
        '含截距、X1、X2、X1²、X2²、X1X2 共 5 个非冗余解释项；LM=nR²，把它与 χ²(5) 的 5% 临界值比较。',
        '方差与 X 成正比，就把方程两边连同截距列一起除以 √X；注意权重是 1/X，不是 1/√X。',
        'BP 看残差平方与解释变量的关系；White 加平方与交叉项；G-Q 排序分组比残差均方；Glejser 看绝对残差；ARCH 看残差平方的滞后依赖。',
        'DW 明显小于 dL 判为正自相关；若落在 dL 与 dU 之间则属于不可判定区，不能下结论。',
        'ρ=0.6 时，把原式滞后一期乘 ρ 后从原式减去，得 Yt−0.6Yt−1=β₁(1−0.6)+β₂(Xt−0.6Xt−1)+vt；PW 首期所有列乘 √(1−0.36)。',
        '稳健标准误只改变方差估计，不改变系数，也不修复内生性；HAC 在此基础上还处理序列相关。',
        '按基准模型→诊断（原假设、统计量、P 值）→处理方法及依据→修正后系数与标准误→残余局限的顺序组织报告。'
      ],
      stataApplications: [
        {
          title: '多重共线性诊断',
          desc: '估计回归后计算方差膨胀因子，判断解释变量间是否存在严重共线性。',
          code: 'reg y labor irrig fert invest machine\nestat vif\ncorr labor irrig fert invest machine'
        },
        {
          title: '异方差检验与稳健推断',
          desc: '画残差图，做 BP 与 White 检验，并用稳健标准误重新估计。',
          code: 'reg y x1 x2\npredict e, resid\nrvfplot, yline(0)\nestat hettest, iid\nestat imtest, white\nreg y x1 x2, vce(robust)'
        },
        {
          title: '自相关诊断与广义差分',
          desc: '声明时间序列，做 DW 与 BG 检验，用普莱斯-Winsten 变换估计。',
          code: 'tsset year\nreg y x\nestat dwatson\nestat bgodfrey, lags(1)\nprais y x\nnewey y x, lag(1)'
        }
      ]
    },

    /* ---------------- 第五章 ---------------- */
    {
      id: 5,
      title: '分布滞后模型与自回归模型',
      icon: '⤳',
      desc: '经济影响不会瞬间完成：滞后结构、动态乘数，以及滞后因变量带来的内生性。',
      tags: ['分布滞后', '阿尔蒙法', '库伊克', 'ARDL', 'h检验'],
      sourceTitle: '第五章 分布滞后模型与自回归模型.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/4x8Kj8YduHnjkQ4xlngoy0',
      practiceTitle: '第五章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/fLSimA3bHEPjto2CAQz3PL',
      goals: [
        '识别滞后效应及其经济成因，计算短期、长期乘数',
        '掌握经验加权与阿尔蒙多项式的估计思路',
        '推导库伊克、自适应预期、局部调整三种机制及误差结构',
        '理解滞后因变量的内生性，会用 IV 与 h/BG 检验'
      ],
      sections: [
        {
          title: '5.1 动态模型与乘数',
          body: `
            <table>
              <tr><th>概念</th><th>公式 / 定义</th><th>注意点</th></tr>
              <tr><td>有限分布滞后</td><td>Yₜ = α + Σᵢ₌₀ˢβᵢXₜ₋ᵢ + uₜ</td><td>无滞后 Y；有效样本约 n−s</td></tr>
              <tr><td>无限分布滞后</td><td>s → ∞</td><td>需施加结构约束</td></tr>
              <tr><td>自回归（本章定义）</td><td>Yₜ = c + bXₜ + ΣφᵢYₜ₋ᵢ + vₜ</td><td>包含滞后因变量</td></tr>
              <tr><td>ARDL(p,q)</td><td>p 为 Y 滞后阶数，q 为 X 最大滞后阶数</td><td>q=0 不是没有 X</td></tr>
              <tr><td>短期乘数</td><td>β₀ 或 θ₀</td><td>当期直接响应</td></tr>
              <tr><td>长期乘数</td><td>FDL：Σβᵢ；ARDL：Σθⱼ/(1−Σφᵢ)</td><td>稳定条件下永久冲击的稳态差</td></tr>
            </table>
            <p>滞后效应的三类成因：<b>心理预期</b>（消费习惯、预期更新）、<b>技术因素</b>（投资形成生产能力需要工期）、<b>制度因素</b>（合同、审批、预算周期）。</p>
          `
        },
        {
          title: '5.2 有限分布滞后的估计',
          body: `
            <table>
              <tr><th>方法</th><th>核心思想</th><th>适用条件及局限</th></tr>
              <tr><td>直接 OLS / 递推</td><td>逐步增加滞后项</td><td>样本充足、外生等；须统一样本比较</td></tr>
              <tr><td>经验加权</td><td>βᵢ = θwᵢ；Z = ΣwᵢXₜ₋ᵢ</td><td>权重需理论依据；Σβᵢ = θΣwᵢ</td></tr>
              <tr><td>阿尔蒙法</td><td>βᵢ = Σⱼaⱼiʲ；Zⱼ = ΣiʲXₜ₋ᵢ</td><td>多项式阶数 m &lt; s；不保证消除共线性</td></tr>
            </table>
            <div class="callout warn"><b>难点</b>　无限滞后项无法在有限样本中直接估计；有限滞后长度难确定；增加滞后项会损失有效样本与自由度；各期 X 易共线、个别系数不稳定。应在理论约束下逐步或用同样本 AIC/BIC 选阶。</div>
          `
        },
        {
          title: '5.3 三类一阶自回归机制',
          body: `
            <p>三类模型都可写为 Yₜ = c + bXₜ + φYₜ₋₁ + vₜ，但经济机制与误差结构不同：</p>
            <table>
              <tr><th>比较</th><th>库伊克</th><th>自适应预期</th><th>局部调整</th></tr>
              <tr><td>机制</td><td>几何衰减</td><td>解释变量预期修正</td><td>被解释变量向目标调整</td></tr>
              <tr><td>约化截距</td><td>α(1−λ)</td><td>αγ</td><td>αδ</td></tr>
              <tr><td>当期 X 系数</td><td>β₀</td><td>βγ</td><td>βδ</td></tr>
              <tr><td>滞后 Y 系数</td><td>λ</td><td>1−γ</td><td>1−δ</td></tr>
              <tr><td>约化误差</td><td>uₜ−λuₜ₋₁</td><td>uₜ−(1−γ)uₜ₋₁</td><td>δuₜ</td></tr>
              <tr><td>长期乘数</td><td>β₀/(1−λ)</td><td>β</td><td>β</td></tr>
            </table>
            <p>λ 为几何衰减系数、γ 为预期适应系数、δ 为调整速度，一般均在 (0,1) 之间。几何滞后系数 βᵢ = β₀λⁱ，平均滞后期为 λ/(1−λ)。</p>
            <div class="callout warn"><b>关键警告</b>　库伊克与自适应预期即便原扰动 u 为白噪声，复合误差也会形成 MA(1) 并与滞后 Y 相关，OLS 可能不一致；局部调整在原误差为创新且 X 外生时没有这一变换导致的问题。</div>
          `
        },
        {
          title: '5.4 工具变量与德宾 h 检验',
          body: `
            <p>滞后因变量与扰动项相关时，可用工具变量法。以第一阶段拟合值的滞后值作工具，需满足<b>相关性、外生性、排除限制</b>三条件；规范 2SLS 写法：</p>
            <pre><code>ivregress 2sls y x1 x2 (L.y = L.x1 L.x2)
estat firststage
estat overid</code></pre>
            <p>含滞后因变量的模型不能直接用 DW 检验自相关，改用<b>德宾 h 检验</b>：</p>
            <div class="math">h = (1 − d/2)·√[ n / (1 − n·SE²) ]</div>
            <p>要求 1 − n·SE² &gt; 0，否则 h 统计量无法构造，应改用 BG 辅助回归检验。</p>
          `
        },
        {
          title: '5.5 ARDL 与信息准则',
          body: `
            <p>ARDL 模型可同时刻画短期动态与长期关系。滞后阶数可在共同样本上比较 AIC/BIC：</p>
            <div class="math">AIC = −2lnL + 2k　　BIC = −2lnL + k·ln(n)</div>
            <p>k 含全部似然参数。BIC 对参数个数惩罚更重，倾向于选择更简洁的模型。</p>
            <div class="callout tip"><b>区分两类冲击</b>　一次性（脉冲）冲击与永久冲击的动态响应不同；直接系数与递推的总动态响应也不同。长期乘数描述的是永久冲击下的稳态变化。</div>
          `
        }
      ],
      exercises: [
        { q: '什么是滞后现象？产生滞后现象的主要原因有哪些？', a: '经济变量受自身或其他变量过去值影响的现象称滞后效应。三类主要原因：心理预期因素（消费习惯、预期更新）、技术因素（投资形成生产能力需要工期）、制度因素（合同、审批、预算执行周期）。' },
        { q: '对分布滞后模型估计存在哪些困难？如何处理？', a: '无限滞后项无法在有限样本中直接估计；有限滞后长度难确定；增加滞后项损失有效样本与自由度；各期解释变量易共线、个别系数不稳定。处理：理论约束下逐步或同样本 AIC/BIC 选阶；有限分布滞后用经验加权与阿尔蒙多项式；几何无限滞后用库伊克变换并检查复合误差内生性。' },
        { q: '三类一阶自回归模型有哪些共性与区别？', a: '共性：都可写为 Yₜ = c + bXₜ + φYₜ₋₁ + vₜ。区别：库伊克基于几何滞后，φ=λ，vₜ=uₜ−λuₜ₋₁；自适应预期基于解释变量预期修正，φ=1−γ，vₜ=uₜ−(1−γ)uₜ₋₁；局部调整基于实际 Y 向目标调整，φ=1−δ，vₜ=δuₜ。前两类即使原 u 为白噪声也可能存在复合误差 MA(1) 与内生性。' },
        { q: '检验一阶自回归模型扰动项自相关，为什么用德宾 h 而不用 DW？', a: 'DW 检验在含滞后因变量的模型中有偏（滞后 Y 与残差相关），不再适用。德宾 h 检验专门针对含滞后因变量的模型，统计量基于 DW 与滞后系数标准误构造；若 1−n·SE² ≤ 0，则改用 BG 辅助回归检验。' },
        { q: '有限分布滞后 Cₜ = 100 + 0.4Iₜ + 0.3Iₜ₋₁ + 0.2Iₜ₋₂ + uₜ。收入一次性增加 1000 元，各期消费变化多少？永久增加呢？', a: '一次性增加 1000 元：第 0 期 400、第 1 期 300、第 2 期 200 元，第 3 期及以后为 0，跨期总增加 900 元。永久增加 1000 元：第 0 期 400、第 1 期 700、第 2 期 900、第 3 期 900 元，之后保持 900 元。长期乘数 = 0.4+0.3+0.2 = 0.9。' },
        { q: '阿尔蒙法：设 βᵢ = 2 + 1.5i − 0.5i²（i=0…4），求各滞后系数、总乘数与组合变量。', a: 'β₀=2、β₁=3、β₂=3、β₃=2、β₄=0，总乘数 10。Z₀=Σᵢ₌₀⁴Xₜ₋ᵢ；Z₁=Xₜ₋₁+2Xₜ₋₂+3Xₜ₋₃+4Xₜ₋₄；Z₂=Xₜ₋₁+4Xₜ₋₂+9Xₜ₋₃+16Xₜ₋₄。变换式 Yₜ = α + 2Z₀ + 1.5Z₁ − 0.5Z₂ + uₜ。' },
        { q: '库伊克变换：Yₜ = 10 + 2Xₜ + 1.2Xₜ₋₁ + 0.72Xₜ₋₂ + … + uₜ。求 λ、变换后截距、长期乘数与平均滞后期。', a: 'λ = 1.2/2 = 0.6。滞后一期乘 0.6 后由原式减去：Yₜ = 4 + 2Xₜ + 0.6Yₜ₋₁ + (uₜ−0.6uₜ₋₁)。长期乘数 = 2/(1−0.6) = 5；平均滞后期 = λ/(1−λ) = 1.5 期；调整速度 1−λ = 0.4。' },
        { q: '自适应预期：Yₜ = 20 + 4Xₜ* + uₜ，Xₜ* = 0.3Xₜ + 0.7Xₜ₋₁*。推导约化模型并求短期、长期乘数。', a: 'Yₜ − 0.7Yₜ₋₁ = 20(1−0.7) + 4×0.3Xₜ + uₜ−0.7uₜ₋₁，即 Yₜ = 6 + 1.2Xₜ + 0.7Yₜ₋₁ + uₜ−0.7uₜ₋₁。适应系数 γ = 0.3，短期乘数 1.2，长期乘数 = 1.2/(1−0.7) = 4。' },
        { q: '局部调整：目标库存 Yₜ* = 50 + 5Xₜ + uₜ，δ = 0.4。推导实际库存动态模型并求调整速度与长期乘数。', a: 'Yₜ−Yₜ₋₁ = 0.4(Yₜ*−Yₜ₋₁)，代入得 Yₜ = 20 + 2Xₜ + 0.6Yₜ₋₁ + 0.4uₜ。调整速度 δ=0.4（每期弥合 40% 目标缺口），短期乘数 2，长期乘数 = 2/(1−0.6) = 5。' },
        { q: 'n=60，DW 统计量 d=1.50，滞后 Y 系数的 SE=0.08，计算 h 并判断 5% 结论。', a: '1−60×0.08² = 0.616，h = (1−1.50/2)·√(60/0.616) ≈ 2.467。|h| > 1.96，5% 水平拒绝"无一阶自相关"原假设。若 SE=0.14，则 1−60×0.0196 = −0.176 &lt; 0，h 统计量无法构造，不能使用该检验。' },
        { q: '工具变量法为什么可能有效？需满足哪些条件？', a: '令 Zₜ₋₁ 为第一阶段拟合值的滞后值。若 E(X₁,ₜ₋₁uₜ)=E(X₂,ₜ₋₁uₜ)=0 且第一阶段系数收敛到常数，则 E(Zₜ₋₁uₜ)=0；若 Zₜ₋₁ 与 Yₜ₋₁ 在控制当期 X 后仍相关，就提供了识别 β₃ 的外生变异。条件是相关性、外生性与排除限制，且当期 X 也须外生。' }
      ],
      checklist: [
        '能区分解释变量滞后与因变量滞后，解释经济机制',
        '能生成 L. / D. 变量并计算短期、长期乘数',
        '能恢复经验加权与阿尔蒙模型各期系数',
        '能推导三类一阶自回归机制及误差结构',
        '能说明工具变量三条件，会计算 Durbin h 并知道适用条件',
        '能在同样本上比较 AIC/BIC 判断 ARDL 滞后结构'
      ],
      practiceQuestions: [
        '补充练习 6（脉冲与永久变化）：Cₜ=100+0.4Iₜ+0.3Iₜ₋₁+0.2Iₜ₋₂+uₜ，收入一次性增加 1000 元与永久增加 1000 元，各期消费分别如何变化？',
        '补充练习 7（自由度）：52 个连续年度、最多滞后 5 期的单解释变量有限分布滞后模型，估计多少个观测、多少参数、残差自由度多少？',
        '补充练习 8（经验加权）：滞后 3 期权数为 (1, 1/2, 1/4, 1/8)，估计组合变量系数为 8，求各期乘数与总乘数；若权数归一化，系数变成多少？',
        '补充练习 9（阿尔蒙法）：设 βᵢ=2+1.5i−0.5i²（i=0…4），求各滞后系数、总乘数，并写出三个组合变量。',
        '补充练习 10（库伊克变换）：Yₜ=10+2Xₜ+1.2Xₜ₋₁+0.72Xₜ₋₂+…，求 λ、变换后截距、长期乘数与平均滞后期，并写出复合扰动项。',
        '补充练习 11（自适应预期）：Yₜ=20+4Xₜ*+uₜ，Xₜ*=0.3Xₜ+0.7Xₜ₋₁*，推导约化模型，求适应系数与短期、长期乘数。',
        '补充练习 12（局部调整）：目标库存 Yₜ*=50+5Xₜ+uₜ，δ=0.4，推导实际库存动态模型，求调整速度与长期乘数。',
        '补充练习 13（德宾 h 检验）：n=60、d=1.50、滞后 Y 系数 SE=0.08，求 h 及 5% 结论；若 SE=0.14 能否使用 h？',
        '补充练习 14（信息准则）：共同样本 n=100，模型 A 的 lnL=−120、k=4；模型 B 的 lnL=−116、k=7，计算 AIC/BIC 并比较。',
        '补充练习 15（ARDL 动态效应）：yₜ=2+0.5yₜ₋₁+0.4xₜ+0.2xₜ₋₁+uₜ，求当期、一期、二期脉冲响应、长期乘数和永久冲击第 2 期响应。',
        '拓展任务：用案例一数据复现经验加权模型二和阿尔蒙模型；用案例二计算 h 和 BG，并写一份 200 字模型评价。'
      ],
      practiceHints: [
        '一次性冲击只在当期及滞后各期依次出现；永久冲击要逐期累加前期影响，最终稳定在长期乘数上。先分清两种冲击再逐期算。',
        '有效观测数=年数−最大滞后阶数；参数个数=斜率个数+截距；残差自由度=有效观测−参数。',
        '各期乘数=组合变量系数×对应权数；把权数除以权数和归一化后，组合变量系数会反向放大，但恢复出的各期乘数不变。',
        '把 i=0…4 逐一代入多项式得各 β；Z0 是各期 X 之和，Z1 是 i 加权和，Z2 是 i² 加权和。',
        'λ 等于滞后系数与当期系数之比；把原式滞后一期乘 λ 从原式减去得约化式；长期乘数=β₀/(1−λ)，平均滞后=λ/(1−λ)。',
        '把预期式代入原式，再将方程滞后一期乘 0.7 与原式相减，得到含滞后 Y 的约化式和复合误差；短期乘数=βγ，长期乘数=β。',
        '从 Yt−Yt−1=δ(Yt*−Yt−1) 出发，代入目标库存式并整理；调整速度就是 δ，长期乘数等于目标式的斜率。',
        'h=(1−d/2)×√(n/(1−n·SE²))。先算 1−n·SE² 是否为正；若为负则 h 无法定义，改用 BG 辅助回归检验。',
        'AIC=−2lnL+2k，BIC=−2lnL+k·ln(n)。n=100 时 BIC 对参数惩罚更重，分别算两个模型再比较谁更小。',
        '用递推 ψj=Σφ·ψ(j−1)+θj 求各期脉冲响应；长期乘数=Σθ/(1−Σφ)；永久冲击第 2 期响应是前三个 ψ 之和。',
        '按案例一的经验加权二与阿尔蒙步骤复现；案例二算 h 与 BG 后写评价，注意样本量、共线性与序列相关的说明。'
      ],
      stataApplications: [
        {
          title: '分布滞后模型估计',
          desc: '生成滞后项，用经验加权与阿尔蒙多项式估计有限分布滞后。',
          code: 'tsset year\ngen LI = L.I\ngen L2I = L2.I\nreg C I LI L2I\nestat dwatson'
        },
        {
          title: '工具变量法处理滞后因变量内生性',
          desc: '用滞后解释变量作工具变量进行 2SLS 估计并做诊断。',
          code: 'ivregress 2sls y x1 x2 (L.y = L.x1 L.x2)\nestat firststage\nestat overid'
        },
        {
          title: 'ARDL 与信息准则选阶',
          desc: '在不同滞后阶数模型上比较 AIC/BIC，计算短期与长期乘数。',
          code: 'tsset t\nvarsoc y x\nreg y L.y x L.x\nestimates store m1\nreg y L.y L2.y x L.x L2.x\nestimates store m2\nestat ic'
        }
      ]
    },

    /* ---------------- 第六章 ---------------- */
    {
      id: 6,
      title: '虚拟变量回归',
      icon: '◧',
      desc: '把性别、地区、季节这类"定性因素"放进回归：0/1 变量、陷阱与交互效应。',
      tags: ['虚拟变量陷阱', '交互项', '结构变化', 'Logit'],
      sourceTitle: '第六章 虚拟变量回归.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/1m5XffY1fJhJAhlRkknI4F',
      practiceTitle: '第六章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/ezg5S2rbjyUjEBbncNFb1V',
      goals: [
        '按类别数正确设置虚拟变量，识别并避免"虚拟变量陷阱"',
        '区分加法形式与乘法形式，解释截距差异与斜率差异',
        '理解交互效应、结构变化检验与分段线性回归',
        '了解线性概率模型的局限与 Logit 模型的基本解释'
      ],
      sections: [
        {
          title: '6.1 虚拟变量设置与"陷阱"',
          body: `
            <p>定性因素不能直接以连续数值测度时，用取值为 0 和 1 的虚拟变量表示。若某定性因素有 m 个互斥类别，<b>含截距项的模型中通常只引入 m−1 个虚拟变量</b>，留一类作基准组。</p>
            <p>例：地区分东部、中部、西部三类，以东部为基准：</p>
            <div class="math">Yᵢ = β₀ + β₁D_midᵢ + β₂D_westᵢ + uᵢ</div>
            <p>东部条件均值 β₀，中部 β₀+β₁，西部 β₀+β₂。</p>
            <div class="callout warn"><b>虚拟变量陷阱</b>　若同时加入东、中、西三个虚拟变量和截距项，三者之和恒等于 1，与截距完全共线，OLS 无法唯一估计。注意：不同定性因素（如性别与城乡）没有必然"非此即彼"关系，两个虚拟变量可同时取 1；同一因素的类别则互斥。</div>
          `
        },
        {
          title: '6.2 案例：国产车与进口车的重量',
          body: `
            <pre><code>sysuse auto.dta, clear
mean weight if foreign==0
mean weight if foreign==1
reg weight i.foreign</code></pre>
            <table>
              <tr><th>组别</th><th>样本量</th><th>平均重量（磅）</th></tr>
              <tr><td>国产汽车（foreign=0）</td><td>52</td><td>3317.115</td></tr>
              <tr><td>进口汽车（foreign=1）</td><td>22</td><td>2315.909</td></tr>
              <tr><td>进口车 − 国产车</td><td>—</td><td>−1001.206</td></tr>
            </table>
            <div class="math">weightᵢ = 3317.115 − 1001.206·foreignᵢ + uᵢ</div>
            <p>截距是国产车平均重量；虚拟变量系数表示进口车平均重量比国产车低约 1001.206 磅。</p>
            <div class="callout tip"><b>解释边界</b>　这是样本均值差异，不应直接解释为"进口身份对重量的因果影响"。</div>
          `
        },
        {
          title: '6.3 加法、乘法形式与交互效应',
          body: `
            <p><b>加法形式</b>只改变截距：<code>Y = β₀ + β₁X + β₂D + u</code>，D 只让截距平移 β₂，斜率不变。</p>
            <p><b>乘法形式</b>（交互项）允许斜率不同：<code>Y = β₀ + β₁X + β₂D + β₃(D·X) + u</code>，D=1 组的截距 β₀+β₂、斜率 β₁+β₃。</p>
            <p><b>两个虚拟变量的交互：</b></p>
            <div class="math">Yᵢ = β₀ + β₁Xᵢ + β₂D₁ᵢ + β₃D₂ᵢ + β₄(D₁ᵢD₂ᵢ) + uᵢ</div>
            <p>例：Y = 50 + 5D₁ + 8D₂ + 12D₁D₂ + u。四组均值分别为 50、55、58、75。若独立相加应为 50+5+8 = 63，实际 75，多出的 <b>12 就是交互效应</b>。</p>
            <div class="callout warn"><b>别混淆</b>　"两个虚拟变量之间的交互"与"虚拟变量和定量变量之间的交互"是两回事，前者检验两个属性同时出现的额外影响，后者检验不同类别的斜率差异。</div>
          `
        },
        {
          title: '6.4 结构变化、分段回归与 LPM/Logit',
          body: `
            <p>虚拟变量可用于<b>结构变化检验</b>（Chow 检验思路）：加入时期虚拟变量及其与解释变量的交互项，联合检验系数是否发生突变。</p>
            <p><b>分段线性回归</b>：设折点 X₀，定义 D = 1(X &gt; X₀)，模型 <code>Y = β₀ + β₁X + β₂D(X−X₀) + u</code>，允许斜率在折点处改变而函数连续。</p>
            <p><b>线性概率模型（LPM）</b>：以 0/1 事件为被解释变量，系数解释为概率变化，但存在异方差、预测概率可能越出 [0,1] 的问题。Logit 模型用 Logistic 函数保证概率在 (0,1) 内，系数需通过几率比（odds ratio）或边际效应解释。</p>
          `
        }
      ],
      exercises: [
        { q: '定性因素有 m 个互斥类别，含截距项的模型中应设置几个虚拟变量？为什么？', a: '设置 m−1 个，留一类作基准组。若设 m 个，则 m 个虚拟变量之和恒等于 1，与截距项完全共线，即"虚拟变量陷阱"，OLS 无法唯一估计。' },
        { q: '教育程度分初中及以下、高中、大专及以上三类，研究者同时加入 D_low、D_middle、D_high 三个虚拟变量，有何问题？如何修正？', a: '三类互斥且穷尽，三者之和恒为 1，与截距完全共线，存在虚拟变量陷阱。应选一类为基准（如初中及以下），只设 D_middle、D_high：Y = β₀ + β₁X + β₂D_middle + β₃D_high + u。' },
        { q: '以 auto.dta 回归 weight 对 i.foreign，得截距 3317.115、foreign 系数 −1001.206。如何解释？', a: '截距 3317.115 是国产车（foreign=0）的平均重量；系数 −1001.206 表示进口车平均重量比国产车低约 1001.206 磅。这是样本均值差异，不宜直接作因果解释。' },
        { q: '设 Y = 50 + 5D₁ + 8D₂ + 12D₁D₂ + u，求四种组合的条件均值并解释交互项。', a: 'D₁=0,D₂=0 时 50；D₁=1,D₂=0 时 55；D₁=0,D₂=1 时 58；D₁=1,D₂=1 时 75。若两因素独立相加应为 63，实际 75，多出的 12 即交互效应，表示两个属性同时出现时的额外影响。' },
        { q: '加法形式与乘法形式（含 D·X）有什么区别？', a: '加法形式 Y=β₀+β₁X+β₂D+u 只改变截距，两组斜率相同；乘法形式 Y=β₀+β₁X+β₂D+β₃(D·X)+u 允许 D=1 组截距变为 β₀+β₂、斜率变为 β₁+β₃，刻画斜率差异。' },
        { q: '虚拟变量与定性因素有何区别？性别虚拟变量和城乡虚拟变量可以同时取 1 吗？', a: '同一因素内部的类别互斥（如东部/中部/西部），其虚拟变量不能同时取 1；但不同因素（如性别与城乡身份）没有非此即彼关系，两个虚拟变量可以同时取 1。这正是"m 类设 m−1 个"规则只适用于同一因素的原因。' },
        { q: '线性概率模型有哪些主要问题？Logit 模型如何改进？', a: 'LPM 的预测概率可能超出 [0,1]，且扰动项存在异方差。Logit 用 Logistic 累积分布函数把线性指数映射到 (0,1)，保证预测概率合法；系数需通过几率比或边际效应解释，通常用极大似然估计。' },
        { q: '如何用虚拟变量做结构变化检验？', a: '引入时期（或组别）虚拟变量 D 及其与主要解释变量的交互项 D·X，估计后对 D 与 D·X 的系数做联合 F 检验。若拒绝"系数均为 0"，说明截距或斜率发生了结构性变化。' }
      ],
      checklist: [
        '能按类别数正确设置虚拟变量并避免陷阱',
        '能区分加法形式与乘法形式，解释截距与斜率差异',
        '能计算并解释交互效应',
        '能用虚拟变量做结构变化检验与分段线性回归',
        '能说出 LPM 的局限与 Logit 的基本解释'
      ],
      practiceQuestions: [
        '拓展练习一（教育程度虚拟变量设置）：把受教育程度分为初中及以下、高中、大专及以上三类，若同时加入三个虚拟变量和截距项有何问题？给出正确设定。',
        '拓展练习二（虚拟变量设置与系数解释）：用 auto 数据比较国产车与进口车重量，解释截距和虚拟变量系数的含义，并说明为何不能直接作因果解释。',
        '拓展练习三（两个虚拟变量的交互效应）：设 Y=50+5D₁+8D₂+12D₁D₂+u，求四种组合的条件均值并解释交互项。',
        '提高层练习（季度模型）：用 2016—2021 年制造业季度利润与销售额数据，分别设定季度因素只影响截距、只影响斜率、两者都影响三种模型，估计并比较。',
        '提高层练习（结构变化检验）：用乘法形式 Y=β₀+β₁X+β₂D+β₃(D·X)+u 检验改革前后截距与斜率差异，写出 Stata 联合检验命令。',
        '综合层练习（Logit 模型）：用 GRADE、GPA、TUCE、PSI 数据估计 Logit 模型，解释机会比与边际效应。',
        '综合层练习（居民储蓄阶段性变化）：用虚拟变量与分段线性回归刻画某一时点前后储蓄行为的变化，并检验折点前后斜率差异。'
      ],
      practiceHints: [
        '三类互斥且穷尽时三个虚拟变量之和恒为 1，与截距完全共线。留一类作基准组，只设 m−1 个虚拟变量。',
        '以国产车为基准：截距是基准组平均重量，虚拟变量系数是进口车相对基准的均值差。均值差描述样本差异，不等于因果效应，想想还有什么因素影响重量。',
        '把 D₁、D₂ 的四种 0/1 组合逐一代入式子；比较 D₁=D₂=1 的值与两个单独效应之和，多出来的部分就是交互效应。',
        '先设 Q2/Q3/Q4 只进截距；再设 X 与 Qj 的乘积只进斜率；最后两者都进。用 test 做联合检验，并比较 R² 与调整 R²。',
        'gen DX=D*X 后 reg Y X D DX；test D DX 联合检验截距与斜率，test DX 只检验斜率差异。',
        'logit GRADE GPA TUCE PSI 后可加 ,or 读机会比；再用 margins, dydx(*) 读平均边际效应，注意与线性概率模型解释不同。',
        '设 hinge=(X−knot) 乘以虚拟变量 (X>=knot)，reg Y X hinge 后 test hinge，检验折点两侧斜率是否不同。'
      ],
      stataApplications: [
        {
          title: '虚拟变量设置与组间均值比较',
          desc: '用 auto 数据比较国产车与进口车重量，理解基准组与虚拟变量陷阱。',
          code: 'sysuse auto.dta, clear\nmean weight if foreign==0\nmean weight if foreign==1\nreg weight i.foreign'
        },
        {
          title: '乘法形式与结构变化检验',
          desc: '加入虚拟变量与定量变量交互项，检验两组截距与斜率差异。',
          code: 'gen DX = D*X\nreg Y X D DX\ntest D DX\ntest DX\ntest D'
        },
        {
          title: '季度虚拟变量与联合检验',
          desc: '以第一季度为基准设置三个季度虚拟变量，检验季节效应。',
          code: 'reg Y X Q2 Q3 Q4\ntest Q2 Q3 Q4\ngen XQ2=X*Q2\ngen XQ3=X*Q3\ngen XQ4=X*Q4\nreg Y X XQ2 XQ3 XQ4\ntest XQ2 XQ3 XQ4'
        }
      ]
    },

    /* ---------------- 第七章 ---------------- */
    {
      id: 7,
      title: '设定误差与测量误差',
      icon: '◇',
      desc: '模型错在哪里？遗漏变量、无关变量、函数形式与数据测量问题的系统诊断。',
      tags: ['遗漏变量偏误', 'RESET', '衰减偏误', '工具变量'],
      sourceTitle: '第七章 设定误差与测量误差.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/JZtEVBocztCOJo0yj2Jsc8',
      practiceTitle: '第七章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/1JhSvY1HR0gcCHA1faQLGC',
      goals: [
        '推导遗漏变量偏误公式并判断偏误方向',
        '区分欠拟合与过拟合，理解 MSE 的偏误—方差权衡',
        '掌握 DW、LM、RESET 等设定诊断的原假设与局限',
        '理解经典测量误差的衰减偏误，掌握工具变量的两个条件'
      ],
      sections: [
        {
          title: '7.1 核心知识点速查',
          body: `
            <table>
              <tr><th>知识点</th><th>核心内容</th><th>易错点</th></tr>
              <tr><td>设定误差</td><td>变量遗漏、无关变量误选、函数形式、扰动项与数据测量问题</td><td>不能把所有异常都归结为遗漏变量</td></tr>
              <tr><td>遗漏变量偏误</td><td>β₂·Cov(X₂,X₃)/Var(X₂)</td><td>方向由遗漏变量影响 Y 的方向与相关方向共同决定</td></tr>
              <tr><td>过拟合</td><td>加入无关变量通常不造成偏误但降低效率</td><td>系数不显著 ≠ 变量一定无关</td></tr>
              <tr><td>MSE</td><td>MSE = 方差 + 偏倚平方</td><td>预测目标下需权衡偏误与方差</td></tr>
              <tr><td>DW 检验</td><td>检验残差一阶自相关，接近 2 通常无明显自相关</td><td>不是直接识别遗漏变量的万能检验</td></tr>
              <tr><td>LM 检验</td><td>LM = nR²，渐近服从 χ²(m)</td><td>m 为约束数/候选遗漏变量数</td></tr>
              <tr><td>RESET 检验</td><td>对拟合值幂项做联合显著性检验</td><td>能提示设定问题，不能识别具体遗漏变量</td></tr>
              <tr><td>解释变量测量误差</td><td>OLS 斜率通常向 0 衰减</td><td>仅在经典测量误差假设下成立</td></tr>
            </table>
          `
        },
        {
          title: '7.2 遗漏变量偏误',
          body: `
            <p>真实模型 Yᵢ = β₀ + β₁X₂ᵢ + β₂X₃ᵢ + uᵢ，若遗漏 X₃ 只回归 Y 对 X₂：</p>
            <div class="math">plim(b₁) = β₁ + β₂·Cov(X₂,X₃)/Var(X₂)</div>
            <div class="math">Bias(b₁) = β₂·Cov(X₂,X₃)/Var(X₂)</div>
            <p><b>偏误方向由两个因素共同决定</b>：遗漏变量对 Y 的真实影响 β₂，以及 X₃ 与 X₂ 的相关方向。仅知道二者相关不足以判断方向。</p>
            <p><b>例：</b>真实模型 Y = 1 + 2X₁ + 0.8X₂ + u，Cov(X₁,X₂)=−2，Var(X₁)=4。偏误 = 0.8×(−2/4) = −0.4，plim(b₁) = 2 − 0.4 = 1.6，短回归系数向下偏误 0.4。</p>
          `
        },
        {
          title: '7.3 过拟合、诊断与测量误差',
          body: `
            <p><b>过拟合</b>（误选无关变量）：在解释变量外生等条件下，加入无关变量通常不产生系统偏误，也不破坏一致性，但会损失效率；若 X₁ 与 X₂ 相关，会增大 β₁ 的方差、使标准误上升、置信区间变宽。</p>
            <p><b>诊断工具：</b>DW 检验残差一阶自相关；LM = nR² 检验候选遗漏变量；RESET 对拟合值幂项做联合检验，在无法指明具体遗漏变量时做一般性诊断。RESET 不拒绝原假设只表示未发现其所检验形式的设定问题，不代表模型绝对正确。</p>
            <p><b>经典测量误差：</b>解释变量存在经典测量误差时，OLS 斜率通常向 0 <b>衰减</b>（attenuation bias）；被解释变量的独立、均值为 0 的经典测量误差主要增加残差方差，不应与前者混淆。</p>
            <div class="callout warn"><b>工具变量条件</b>　①相关性：与内生解释变量在控制其他变量后足够相关；②外生性/排除性：不与误差项相关，且不能绕过内生变量直接影响 Y。仅有第一阶段强相关不足以证明有效。</div>
          `
        },
        {
          title: '7.4 课堂易错点检查',
          body: `
            <ul class="plain">
              <li>遗漏变量偏误方向不能只看相关系数，必须同时判断遗漏变量对 Y 的影响方向。</li>
              <li>误选无关变量影响估计效率，不等同于产生遗漏变量偏误。</li>
              <li>DW 直接检验残差一阶自相关，不是所有遗漏变量问题的万能检验。</li>
              <li>LM 的 nR² 要与 χ²(m) 比较，m 应与联合检验的约束数一致。</li>
              <li>解释变量经典测量误差导致衰减偏误；被解释变量测量误差主要影响精度。</li>
              <li>小样本下测量误差辅助检验功效有限，p 值接近边界时应谨慎表述。</li>
            </ul>
          `
        }
      ],
      exercises: [
        { q: '真实模型 Y = 1 + 2X₁ + 0.8X₂ + u，Cov(X₁,X₂)=−2，Var(X₁)=4。遗漏 X₂ 时 X₁ 系数的概率极限是多少？', a: '偏误 = β₂·Cov(X₁,X₂)/Var(X₁) = 0.8×(−2/4) = −0.4。plim(b₁) = 2 − 0.4 = 1.6，即短回归中 X₁ 系数向下偏误 0.4。' },
        { q: '遗漏变量偏误的方向由什么决定？', a: '由两个因素共同决定：遗漏变量 X₃ 对 Y 的真实影响 β₂，以及 X₃ 与已纳入变量 X₂ 的相关方向。仅知道二者相关并不足以判断偏误方向。' },
        { q: '研究者额外加入与消费无关的地区编号 X₂，属于欠拟合还是过拟合？主要后果是什么？', a: '属于过拟合（误选无关变量）。若 X₂ 确实无关且满足外生性，收入系数仍可无偏、一致，但可能因 X₂ 与收入相关而增大收入系数方差，降低估计精度。应结合理论、联合检验和模型目的决定是否保留，不能仅因单项 p 值大就机械删除。' },
        { q: '想用地方贫困人口数 ps 作为中央财政拨款 aid 的工具变量，解释地方财政支出 exp。需满足什么条件？有何风险？', a: '①相关性：ps 与 aid 在控制其他变量后足够相关；②外生性/排除性：ps 不与财政支出方程误差项相关，也不能绕过 aid 直接影响 exp。风险在于贫困人口数量可能直接影响社会救助、公共服务和扶贫支出需求，从而直接影响 exp，排除性条件存疑。仅第一阶段相关性强不足以证明工具变量有效。' },
        { q: 'RESET 检验的原假设是什么？不拒绝原假设能否说明模型完全正确？', a: 'RESET 对拟合值的幂项做联合显著性检验，原假设是这些幂项系数联合为零（即设定的函数形式没有遗漏的非线性）。不拒绝只说明未发现其所检验形式的设定问题，不能证明模型绝对正确。' },
        { q: '解释变量与被解释变量的经典测量误差后果有何不同？', a: '解释变量的经典测量误差通常使 OLS 斜率向 0 衰减（衰减偏误），并破坏一致性；被解释变量的独立、均值为 0 的经典测量误差主要增加残差方差、降低精度，一般不造成斜率偏误。' },
        { q: 'MSE = 方差 + 偏倚平方 说明什么？', a: '预测误差均方由估计量的方差与偏误平方共同构成。在预测目标下，降低偏误（如加入更多变量）可能增大方差，需要在二者之间权衡，而非一味追求无偏或最小方差。' },
        { q: '为什么不能把所有模型诊断异常都归结为遗漏变量？', a: '设定误差还包括无关变量误选、函数形式错误、扰动项结构问题和数据测量误差等。DW 异常可能只是自相关，RESET 显著可能是函数形式问题。应针对具体诊断结果，结合理论逐一排查。' }
      ],
      checklist: [
        '能推导遗漏变量偏误公式并判断偏误方向',
        '能区分欠拟合与过拟合，说明各自后果',
        '能说出 DW、LM、RESET 的原假设与局限',
        '能区分解释变量与被解释变量测量误差的后果',
        '能说明工具变量的相关性与外生性/排除性条件'
      ],
      practiceQuestions: [
        '课堂练习：解释家庭消费支出 Y，核心解释变量为可支配收入 X₁，额外加入理论上无关的地区编号 X₂，判断属于欠拟合还是过拟合并说明后果。',
        '练习二（计算遗漏变量偏误）：真实模型 Y=1+2X₁+0.8X₂+u，Cov(X₁,X₂)=−2，Var(X₁)=4，遗漏 X₂ 时 X₁ 系数的概率极限与偏误是多少？',
        '提高层练习（DW 与 LM 检验）：用农业生产数据分别估计三个模型，计算 DW 统计量，并用 LM 检验是否遗漏粮食播种面积。',
        '提高层练习（RESET 检验）：对中国进口总额模型做 RESET 检验，说明原假设、统计结论与局限。',
        '练习六（识别工具变量条件）：用地方贫困人口数 ps 作为中央财政拨款 aid 的工具变量解释地方财政支出 exp，说明两个基本条件并分析识别风险。',
        '综合层练习：完成进口总额模型诊断，撰写一段不少于 300 字的模型评价，明确各检验的原假设、统计结论和局限。',
        '思考题：为什么 DW 统计量不能直接当作识别遗漏变量的万能检验？RESET 显著能否直接解释为某个变量被遗漏？'
      ],
      practiceHints: [
        '加入理论上无关的变量属于过拟合。若它确实外生，收入系数仍无偏，但若与收入相关会增大方差；想想地区编号与收入是否相关。',
        '用 plim(b₁)=β₁+β₂·Cov(X₁,X₂)/Var(X₁)，先算出偏误项 β₂·(−2/4)，再得到短回归系数的概率极限。',
        '对三个模型分别 estat dwatson 看残差一阶自相关；LM 用残差对全部解释变量加候选遗漏变量回归取 nR²，与 χ²(m) 比较。',
        'estat ovtest 的原假设是拟合值幂项系数联合为零；拒绝说明存在一般性设定问题，但不能指出具体遗漏了哪个变量。',
        '工具变量要满足相关性（与 aid 相关）和外生性/排除性（不直接影响 exp、不与误差相关）。想一想贫困人口数量是否也会直接影响地方财政支出。',
        '按原假设→统计量→P 值→结论组织，把 DW、LM、RESET、测量误差检验逐项写清，并说明各自的局限。',
        'DW 只检验残差一阶自相关，不是遗漏变量的万能检验；RESET 是一般性设定诊断，显著并不能定位具体遗漏变量。'
      ],
      stataApplications: [
        {
          title: '遗漏变量与 RESET 检验',
          desc: '提取残差画时序图，做 DW、LM 与 RESET 检验，判断设定问题。',
          code: 'tsset year\nreg im gdp\npredict e, resid\ntwoway line e year, yline(0)\nestat dwatson\nreg e gdp exchange\nscalar LM = e(N)*e(r2)\ndisplay LM\nreg im gdp\nestat ovtest'
        },
        {
          title: 'DW 检验与模型比较',
          desc: '对农业生产数据估计三个模型，比较残差一阶自相关。',
          code: 'use fertilizer.dta, clear\ntsset year\nreg output fertilizer area population\nestat dwatson\nreg output fertilizer area\nestat dwatson\nreg output fertilizer\nestat dwatson'
        },
        {
          title: '测量误差残差辅助检验',
          desc: '把可疑变量对辅助变量回归取残差，加入结果方程检验。',
          code: 'reg x z\npredict e, resid\nreg y x controls e, vce(robust)\nivregress 2sls y controls (x=z), vce(robust)'
        }
      ]
    },

    /* ---------------- 第八章 ---------------- */
    {
      id: 8,
      title: '时间序列计量经济模型',
      icon: '⌁',
      desc: '伪回归、单位根、协整：先问"稳不稳"，再谈"长期关系"。',
      tags: ['ADF检验', '协整', 'EG两步', 'Johansen', 'ECM/VECM'],
      sourceTitle: '第八章 时间序列计量经济模型.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/omqmwU47wvrPdVkJifCFRZ',
      practiceTitle: '第八章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/Zh0zuMnKtZ90eXSTjVJpkv',
      goals: [
        '理解伪回归与平稳性概念，会判断单整阶数 I(d)',
        '掌握 DF/ADF 检验的原假设、确定性项与滞后阶数选择',
        '区分 EG 两步法与 Johansen 系统协整检验',
        '理解 ECM 与 VECM 如何刻画长期均衡与短期调整'
      ],
      sections: [
        {
          title: '8.1 核心知识点速查',
          body: `
            <table>
              <tr><th>知识点</th><th>核心内容</th><th>易错点</th></tr>
              <tr><td>伪回归</td><td>非平稳变量间可能出现虚假的高 R² 与显著 t/F</td><td>不能把水平回归显著直接解释为经济关系</td></tr>
              <tr><td>弱平稳</td><td>均值、方差不随时间变；协方差只与时间间隔有关</td><td>仅均值稳定不足以证明弱平稳</td></tr>
              <tr><td>随机游走</td><td>Yₜ = Yₜ₋₁ + εₜ，方差随时间增加</td><td>随机游走不是平稳序列</td></tr>
              <tr><td>单整阶数</td><td>差分 d 次后平稳、d−1 次仍非平稳，记 I(d)</td><td>必须逐阶判断，不能只看水平序列</td></tr>
              <tr><td>ADF 原假设</td><td>H₀：存在单位根；H₁：平稳</td><td>左侧单边检验，统计量越负越倾向拒绝 H₀</td></tr>
              <tr><td>EG 两步法</td><td>先估长期回归，再检验残差平稳性</td><td>第二步须用协整残差专用临界值</td></tr>
              <tr><td>Johansen</td><td>基于 VAR/VECM，可检验多个协整向量</td><td>协整秩与滞后阶数、确定性项设定有关</td></tr>
              <tr><td>ECM / VECM</td><td>短期差分项 + 滞后长期均衡误差项</td><td>只有协整成立时才有长期误差修正解释</td></tr>
            </table>
          `
        },
        {
          title: '8.2 AR(1)、随机游走与单整阶数',
          body: `
            <p>考虑 AR(1)：Yₜ = φYₜ₋₁ + εₜ：</p>
            <table>
              <tr><th>情形</th><th>序列特征</th><th>平稳性判断</th></tr>
              <tr><td>φ = 0.5</td><td>冲击影响逐渐衰减，围绕稳定均值波动</td><td>平稳，I(0)</td></tr>
              <tr><td>φ = 0.95</td><td>冲击持续性强，但最终衰减</td><td>平稳但高度持久</td></tr>
              <tr><td>φ = 1</td><td>随机游走，冲击永久累积，方差随时间增加</td><td>非平稳，通常 I(1)</td></tr>
              <tr><td>φ = 1.05</td><td>冲击影响不断放大</td><td>爆炸性过程，非平稳</td></tr>
            </table>
            <p>随机游走的一阶差分为白噪声，故原序列为 I(1)。判断单整阶数要逐阶做单位根检验：水平序列非平稳、一阶差分平稳 → I(1)。</p>
          `
        },
        {
          title: '8.3 DF 与 ADF 检验',
          body: `
            <p>DF 检验 AR(1) 过程是否含单位根；ADF 加入滞后差分项以控制扰动项自相关。</p>
            <pre><code>tsset year
tsline lnY lnX, xlabel(1995(5)2021)
dfuller lnY, lags(1) trend
dfuller lnX, lags(1) trend
gen dlnY = D.lnY
dfuller dlnY, lags(1) drift</code></pre>
            <div class="callout warn"><b>五个易错点</b>　①ADF 原假设是"有单位根"不是平稳；②统计量必须与相同确定性项、相同设定下的临界值比较；③滞后差分项用于控制自相关，不能为追求显著随意选阶；④一阶差分在 5% 显著而在 1% 不显著时须注明显著性水平；⑤ADF 结论对趋势项、滞后阶数和样本区间较敏感。</div>
          `
        },
        {
          title: '8.4 协整：EG 两步法与 Johansen',
          body: `
            <p><b>EG 两步法（两变量）：</b>第一步估计长期回归 lnY = α + βlnX + u；第二步对残差做协整专用单位根检验。只有两变量同阶单整（常见 I(1)）时才适用，且第二步必须用协整残差专用临界值，不能机械套用普通 ADF 临界值。</p>
            <pre><code>egranger lnY lnX, lags(1) trend regress
reg lnY lnX
predict ect_yx, resid
reg dlnY dlnX L.ect_yx</code></pre>
            <p><b>Johansen 检验（多变量系统）：</b>基于 VAR/VECM，可检验多个协整向量；协整秩与 VAR 滞后阶数、确定性项设定有关。</p>
            <pre><code>varsoc lnGDP lnConsume lnEmploy      // 选滞后阶数
vecrank lnGDP lnConsume lnEmploy, lags(3) trend max
vec lnGDP lnConsume lnEmploy, lags(3) trend
veclmar                               // 残差自相关
vecstable                             // 系统稳定性</code></pre>
            <div class="callout warn"><b>不成立的后果</b>　若 lnY、lnX 为 I(2)，标准 I(1) EG 检验不能直接使用；若为 I(1) 但 EG 残差不平稳，则不应强行建立 ECM。协整表示长期统计均衡，不自动等于因果关系。</div>
          `
        },
        {
          title: '8.5 ECM 与规范分析流程',
          body: `
            <div class="math">ΔlnCₜ = γ₀ + γ₁ΔlnYₜ + λ·ECTₜ₋₁ + εₜ</div>
            <p>误差修正项 ECT 系数为负且显著，说明偏离长期均衡时存在向均衡回归的调整机制；绝对值可近似解释为上一期偏离量在本期被修正的比例（解释前须先明确 ECT 的构造方向）。</p>
            <p><b>时间序列分析的规范步骤：</b></p>
            <ol class="plain">
              <li>明确经济理论、变量定义、数据频率、区间、单位与口径</li>
              <li>绘制水平与对数序列图，观察趋势、波动、异常值与结构变化</li>
              <li>按理论与图形选择 ADF 的确定性项，确定滞后阶数并检查残差自相关</li>
              <li>分别检验水平与差分序列，确定各变量单整阶数</li>
              <li>满足单整条件才做协整检验：两变量用 EG，多变量系统用 Johansen</li>
              <li>协整成立后估计长期关系并建立 ECM/VECM，不成立时不得强行估计</li>
              <li>对 VECM 做残差自相关与稳定性诊断，必要时调整滞后阶数</li>
              <li>报告统计量、临界值或 P 值、确定性项、滞后阶数、样本量与经济含义</li>
            </ol>
          `
        }
      ],
      exercises: [
        { q: '什么是伪回归？为什么非平稳变量间可能出现高 R²？', a: '伪回归指非平稳变量间即使没有真实经济联系，回归也可能出现高 R² 和显著的 t/F 统计量。因为非平稳序列（如随机游走）各自随时间漂移，水平回归容易把共同趋势误当作关系。不能把水平回归显著直接解释为经济关系，须先做平稳性与协整检验。' },
        { q: '某变量 Z 的水平序列在 5% 水平不能拒绝单位根，一阶差分在 5% 水平拒绝单位根。Z 的单整阶数是多少？', a: 'Z 水平序列非平稳、一阶差分平稳，因此 Z 为一阶单整序列，记 I(1)。' },
        { q: 'ADF 检验的原假设是什么？统计量越大越好还是越小越好？', a: '原假设 H₀：存在单位根（序列非平稳）；备择 H₁：平稳。ADF 是左侧单边检验，统计量越负（越小）越有利于拒绝原假设。' },
        { q: 'DF 检验与 ADF 检验有何区别？', a: 'DF 检验 AR(1) 过程是否含单位根，要求扰动项无自相关；ADF 在检验方程中加入滞后差分项以控制扰动项自相关，是 DF 的拓展。滞后阶数过少可能残留自相关，过多会损失自由度。' },
        { q: 'EG 两步法的第二步为什么不能用普通 ADF 临界值？', a: '第二步检验的是估计出来的协整残差的平稳性，残差是由第一步估计得到、并非直接观测序列，其分布与普通 ADF 不同，必须使用 Engle-Granger 协整残差专用临界值，否则会错误地更容易拒绝原假设。' },
        { q: '什么情况下应使用 Johansen 检验而不是 EG 两步法？', a: '当系统含三个及以上变量、可能存在多个协整向量时，单方程 EG 方法不能完整识别多个协整关系，应使用基于 VAR/VECM 的 Johansen 系统协整检验，同时检验协整秩。' },
        { q: 'ECM 中误差修正项系数为负且显著，说明什么？', a: '说明当被解释变量偏离长期均衡时，存在向长期均衡回归的调整机制；其绝对值在简单模型下可近似解释为上一期偏离量在本期被修正的比例。若系数不显著或符号不符，应重新检查长期关系、变量方向、滞后阶数与模型设定。' },
        { q: '案例：对财政收入 Y 与各项税收 X 取对数后做 ADF 与 EG 检验，完整流程是什么？', a: '①录入数据、tsset year、生成 lnY、lnX、画 tsline 趋势图；②对 lnY、lnX 做含趋势项的 ADF 检验，若不能拒绝单位根，再对一阶差分做含 drift 的 ADF；③确认同阶单整后运行 egranger lnY lnX，用专用临界值判断残差是否平稳；④协整成立则 reg lnY lnX 提取残差 ect，再 reg dlnY dlnX L.ect 建立 ECM；⑤报告统计量、临界值、确定性项与滞后阶数，并核对经济含义。' },
        { q: 'VECM 估计后为什么还要做 veclmar 和 vecstable？', a: '协整秩只说明长期关系数量，不能保证模型设定充分。veclmar 检验残差是否仍有自相关，vecstable 检验系统是否稳定；若诊断不通过，需调整滞后阶数重新估计，否则推断不可靠。' },
        { q: '为什么"协整"不等于"因果"？', a: '协整表示变量间存在长期统计均衡关系，是统计意义上的共同变动约束。因果解释还需要理论机制、识别策略（如外生性、工具变量）等支持，不能仅凭协整或显著系数宣称因果。' }
      ],
      checklist: [
        '能识别伪回归并说明平稳性的含义',
        '能根据 AR(1) 情形与差分结果判断单整阶数 I(d)',
        '能正确设定 ADF 检验的确定性项与滞后阶数并解读结果',
        '能区分 EG 两步法与 Johansen 检验的适用条件',
        '能解释 ECM/VECM 误差修正项并做残差与稳定性诊断',
        '能按规范流程完成一次完整的时间序列实证分析'
      ],
      practiceQuestions: [
        '练习一（判断平稳性与单整阶数）：某变量 Z 水平序列在 5% 水平不能拒绝单位根，一阶差分在 5% 水平拒绝单位根，判断 Z 的单整阶数。',
        '基础层：对财政收入 Y 与各项税收 X 取对数，绘制趋势图并做 ADF 检验，判断单整阶数。',
        '提高层（协整分析一）：用财政收入—税收数据做 EG 两步法协整检验，建立误差修正模型并解释 ECT 系数。',
        '提高层（协整分析二）：用固定资产—主营业务收入数据完成协整检验与 ECM 估计。',
        '综合层：用西藏城镇居民消费—可支配收入模型完成 ADF 检验、EG 协整与 ECM，提交 Stata do 文件、主要输出表和不少于 500 字的结果解释。',
        '系统案例：对中国 GDP、消费和就业系统用 varsoc 选滞后阶数、vecrank 检验协整秩、vec 估计 VECM，并做 veclmar 与 vecstable 诊断。',
        '思考题：为什么不能因为水平回归 R² 高、t 值显著就直接认定变量之间存在长期经济关系？'
      ],
      practiceHints: [
        '水平序列不拒绝单位根说明非平稳；一阶差分拒绝单位根说明差分后平稳，因此是 I(1)。记住要逐阶判断。',
        '先 tsset year、生成 lnY 与 lnX、画 tsline 看趋势；dfuller 对水平序列考虑 trend，对一阶差分考虑 drift，比较统计量与临界值。',
        '第一步 reg lnY lnX 取残差；第二步对残差做协整专用单位根检验，不能用普通 ADF 临界值；协整成立后 reg dlnY dlnX L.ect，误差修正项系数应为负且显著。',
        '同样先确认两变量同阶单整，再 EG 检验残差平稳性，最后建 ECM；解释 ECT 系数前先明确残差是怎么构造的。',
        '按 ADF→EG→ECM 流程走，提交 do 文件、输出表和 500 字解释；注意写清显著性水平、确定性项和滞后阶数。',
        'varsoc 选 VAR 滞后阶数；vecrank 定协整秩；vec 估计 VECM；再用 veclmar 查残差自相关、vecstable 查系统稳定性。',
        '非平稳序列若有共同趋势，水平回归会出现高 R² 和显著 t 值的伪回归。必须先做单位根与协整检验，协整成立才谈长期关系。'
      ],
      stataApplications: [
        {
          title: '平稳性与单整阶数判断',
          desc: '声明时间变量，画趋势图，对水平与一阶差分序列做 ADF 检验。',
          code: 'tsset year\ntsline lnY lnX\ndfuller lnY, lags(1) trend\ndfuller lnX, lags(1) trend\ngen dlnY = D.lnY\ndfuller dlnY, lags(1) drift'
        },
        {
          title: 'EG 两步法与误差修正模型',
          desc: '估计长期关系，检验协整残差，建立 ECM。',
          code: 'egranger lnY lnX, lags(1) trend regress\nreg lnY lnX\npredict ect_yx, resid\nreg dlnY dlnX L.ect_yx'
        },
        {
          title: 'Johansen 协整与 VECM 诊断',
          desc: '用三变量系统选滞后阶数、检验协整秩、估计 VECM 并做稳定性诊断。',
          code: 'varsoc lnGDP lnConsume lnEmploy\nvecrank lnGDP lnConsume lnEmploy, lags(3) trend max\nvec lnGDP lnConsume lnEmploy, lags(3) trend\nveclmar\nvecstable'
        }
      ]
    },

    /* ---------------- 第九章 ---------------- */
    {
      id: 9,
      title: '内生性问题处理',
      icon: '⟲',
      desc: '当解释变量与误差项相关：工具变量、2SLS、过度识别与弱工具变量。',
      tags: ['内生性', '2SLS', 'Sargan检验', '弱工具变量'],
      sourceTitle: '第九章 内生性问题处理.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/m7P1zqKlX95IuLmIIrfGXF',
      practiceTitle: '第九章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/L5VjV8IonOG5PlXiZ7wAF7',
      goals: [
        '理解内生性为什么使 OLS 估计有偏且不一致',
        '掌握工具变量的相关性与外生性条件',
        '会用 2SLS 估计并解释两阶段结果',
        '会做 Sargan 过度识别检验与弱工具变量诊断'
      ],
      sections: [
        {
          title: '9.1 内生性与 OLS 偏误',
          body: `
            <p>简单回归 Y = β₀ + β₁X + μ，OLS 估计量：</p>
            <div class="math">β̂ = β₁ + Corr(X, μ)·(δμ/δX)</div>
            <p>若 X 外生，Corr(X,μ)=0，OLS 一致；若 X 与 μ 相关（遗漏变量、联立性、测量误差、动态面板偏误等原因），Corr(X,μ)≠0，OLS 有偏且不一致，样本量再大也不会消失。</p>
          `
        },
        {
          title: '9.2 工具变量法的基本原理',
          body: `
            <p>工具变量 Z 需满足两个条件：<b>相关性</b>（Cov(Z,X)≠0）与<b>外生性</b>（Cov(Z,μ)=0，且 Z 只能通过 X 影响 Y，即排除限制）。</p>
            <div class="math">β̂_IV = β₁ + [Corr(Z,μ)/Corr(Z,X)]·(δμ/δX)</div>
            <p>若 Z 完全外生，Corr(Z,μ)=0，则 IV 估计一致。若 Z 与 X 只是弱相关，IV 估计的偏差可能比 OLS 还大。</p>
            <p><b>矩估计与识别：</b>按工具变量个数与内生解释变量个数比较，分为<b>恰好识别</b>（矩方程数=参数数）、<b>识别不足</b>（矩方程数&lt;参数数）、<b>过度识别</b>（矩方程数&gt;参数数）。</p>
          `
        },
        {
          title: '9.3 2SLS 的 Stata 实现（auto 案例）',
          body: `
            <p>检验汽车油耗量 mpg 与重量 weight 对价格 price 的影响。length 与 headroom 影响 weight 但不直接影响 price，可作工具变量。</p>
            <pre><code>sysuse auto.dta, clear
ivregress 2sls price mpg (weight = length headroom), first
estat firststage      // 弱工具变量诊断
estat overid          // 过度识别检验</code></pre>
            <p>命令中 <code>first</code> 选项令 Stata 汇报第一阶段结果；不写则只汇报第二阶段。第一阶段用工具变量对内生变量回归，取拟合值替代原内生变量进入第二阶段。</p>
          `
        },
        {
          title: '9.4 过度识别检验与弱工具变量',
          body: `
            <p><b>Sargan 过度识别检验</b>：仅适用于工具变量数多于内生变量数的模型。原假设"所有工具变量都与误差项不相关"。做法：将 2SLS 残差 μ̂₁ 对所有工具变量 Z 回归，检验 Z 系数联合显著性。若显著，说明工具变量与残差相关，工具变量可能无效。</p>
            <p>案例中 Sargan chi2(1) = 1.62236（p = 0.2028），Basmann chi2(1) = 1.56906（p = 0.2103），均大于 0.05，无法拒绝原假设，两个工具变量通过检验。</p>
            <p><b>弱工具变量</b>：工具变量与内生变量相关但较弱。Staiger 与 Stock (1997) 经验准则：第一阶段工具变量的 F 统计量应大于 10（仅适用于模型中只有一个内生解释变量的情形）。Stata 用 <code>estat firststage</code> 检验。</p>
            <div class="callout tip"><b>弱工具变量的三种处理思路</b>　①减少工具变量个数（个数越多，对第一阶段 F 要求越高）；②采用有限信息极大似然估计（LIML），对推断偏差不如 2SLS 敏感；③寻找更强的工具变量。</div>
          `
        }
      ],
      exercises: [
        { q: '内生性产生的主要原因有哪些？为什么 OLS 会不一致？', a: '主要原因：遗漏变量、联立性（互为因果）、测量误差、动态面板中滞后因变量与误差相关。若 Corr(X,μ)≠0，OLS 估计量 β̂ = β₁ + Corr(X,μ)·(δμ/δX) 含非零偏误项，且该偏误不随样本量增大而消失，因此不一致。' },
        { q: '工具变量必须满足哪两个条件？', a: '①相关性：工具变量 Z 与内生解释变量 X 在控制其他变量后足够相关；②外生性/排除性：Z 不与结构方程误差项 μ 相关，且不能绕过 X 直接影响被解释变量 Y。' },
        { q: '什么是恰好识别、识别不足与过度识别？', a: '按矩方程个数与待估参数个数比较：相等为恰好识别；矩方程少于参数为识别不足（无法识别）；矩方程多于参数为过度识别（可做过度识别检验）。' },
        { q: 'Sargan 检验的原假设是什么？为什么只能用于过度识别模型？', a: '原假设是所有工具变量都与误差项不相关（工具变量均有效）。做法是把 2SLS 残差对全部工具变量回归，检验系数联合显著。恰好识别时工具变量个数等于内生变量个数，残差与工具变量可恰好拟合，无法构造有意义的检验，故只适用于过度识别情形。' },
        { q: 'auto 案例中 Sargan 检验 p = 0.2028，如何解读？', a: 'p = 0.2028 > 0.05，无法拒绝"工具变量都有效"的原假设，说明 length 与 headroom 作为 weight 的工具变量通过了过度识别检验，没有证据表明它们与误差项相关。' },
        { q: '什么是弱工具变量？如何诊断？', a: '弱工具变量指 Z 与内生变量 X 相关但相关程度很低。可用第一阶段回归中工具变量的 F 统计量诊断，Staiger-Stock 经验准则是 F > 10（仅适用于单个内生解释变量）；Stata 中用 <code>estat firststage</code>。弱工具变量会使 IV 估计偏差甚至大于 OLS。' },
        { q: '发现弱工具变量后有哪些处理思路？', a: '①减少工具变量个数；②改用有限信息极大似然估计（LIML），对推断偏差不如 2SLS 敏感；③寻找更强的工具变量。' },
        { q: '在 Stata 中用 length 和 headroom 作为 weight 的工具变量估计 price 方程，写出命令并说明 first 选项作用。', a: '<code>ivregress 2sls price mpg (weight = length headroom), first</code>。括号内为"内生变量 = 工具变量"设定；<code>first</code> 选项让 Stata 同时汇报第一阶段回归结果，便于检查工具变量相关性；不加则只汇报第二阶段。' }
      ],
      checklist: [
        '能解释内生性的来源及 OLS 不一致的原因',
        '能说出工具变量的相关性与外生性/排除性条件',
        '能区分恰好识别、识别不足与过度识别',
        '能用 ivregress 2sls 估计并解释两阶段结果',
        '能做 Sargan 检验与弱工具变量诊断，知道处理思路'
      ],
      practiceQuestions: [
        '课后题 1：如果工具变量与随机扰动项相关，那么工具变量法得到的参数是否一致？',
        '课后题 2（教育回报率）：考虑 wage=α₀+α₁edu+μ，为什么受教育程度与 μ 相关？个人基因是否是 edu 的合适工具变量？还有哪些变量可作为工具变量？',
        '课后题 3：通过数学推导，解释为什么内生性问题会导致参数估计有偏。',
        '课后题 4：如果工具变量与内生解释变量的相关性较弱，会导致什么后果？',
        '课后题 5（内生性检验）：用 auto 数据比较 OLS 与 2SLS 的 weight 系数（约 1.76 与 0.75），说明如何据此判断内生性。',
        '课后题 6（控制函数法）：用 reg weight length headroom mpg 生成残差，再回归 price 并检验残差系数显著性，说明判断逻辑。',
        '课后题 7（工具变量选择原则）：说明工具变量的外生性、强度与排除约束三个条件，并举例说明香烟价格作为吸烟工具变量的合理性。'
      ],
      practiceHints: [
        '看 IV 估计式：偏差项含 Corr(Z,μ)/Corr(Z,X)。若工具变量与扰动项相关，这一项不为零，估计不一致。',
        '受教育程度可能与能力、家庭背景等（在 μ 中）相关。工具变量要影响 edu 但不直接影响 wage，如教育补助、父母教育、兄弟姐妹数；再想基因是否满足排除性。',
        '从 β̂=β+Corr(X,μ)·(σμ/σX) 出发，Cov(X,μ) 不为零时偏误不随样本量增大而消失。',
        '工具变量与内生变量弱相关时，第一阶段 F 值小，IV 偏差可能超过 OLS。经验准则是 F 大于 10，可用 estat firststage 检查。',
        'OLS 系数约 1.76、2SLS 约 0.75，差距很大说明 weight 可能是内生变量。回想豪斯曼检验比较两者差异的逻辑。',
        '第一阶段 reg weight length headroom mpg 取残差 res；把 res 加入 price 方程，若 res 系数显著则说明 weight 内生。',
        '三个条件是外生性、强度（第一阶段 F 足够大）、排除约束（只通过内生变量影响被解释变量）。香烟价格影响吸烟，但是否直接影响婴儿体重需要论证。'
      ],
      stataApplications: [
        {
          title: '两阶段最小二乘法（2SLS）',
          desc: '以 auto 数据为例，用 length 与 headroom 作 weight 的工具变量。',
          code: 'sysuse auto.dta, clear\nivregress 2sls price mpg (weight = length headroom), first\nestat firststage\nestat overid'
        },
        {
          title: '弱工具变量诊断',
          desc: '查看第一阶段 F 统计量，判断工具变量是否与内生变量强相关。',
          code: 'ivregress 2sls price mpg (weight = length headroom), first\nestat firststage\ndisplay "经验准则：第一阶段 F > 10"'
        },
        {
          title: '过度识别约束检验',
          desc: '检验多个工具变量是否都与误差项不相关。',
          code: 'ivregress 2sls price mpg (weight = length headroom)\nestat overid'
        }
      ]
    },

    /* ---------------- 第十章 ---------------- */
    {
      id: 10,
      title: '面板数据模型',
      icon: '▦',
      desc: '纵横两个维度的数据：混合回归、固定效应、随机效应与豪斯曼检验。',
      tags: ['固定效应', '随机效应', 'Hausman检验', 'xtreg'],
      sourceTitle: '第十章 面板数据模型.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/BSEes9GHT67RgTcrZ5kmgy',
      practiceTitle: '第十章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/l1dKeJsd7RuZHebbUVEV9u',
      goals: [
        '区分混合模型、固定效应模型与随机效应模型',
        '理解个体效应模型设定与复合扰动项',
        '会用 xtreg 做组内估计与 LSDV 估计',
        '会用传统与稳健豪斯曼检验在 FE 与 RE 之间选择'
      ],
      sections: [
        {
          title: '10.1 面板数据模型分类',
          body: `
            <p>面板数据模型通常分三类：<b>混合模型</b>、<b>固定效应模型</b>（个体 / 时间 / 双固定效应）、<b>随机效应模型</b>。</p>
            <p>若把所有数据混在一起做 OLS（混合回归），忽略个体不可观测异质性，若该异质性与解释变量相关则估计不一致；若逐个个体单独回归，则忽略个体共性。</p>
            <div class="math">yᵢₜ = xᵢₜ′β + zᵢ′δ + uᵢ + εᵢₜ</div>
            <p>其中 zᵢ 为不随时间变化的个体特征（如性别），xᵢₜ 可随个体与时间变化。复合扰动项由 uᵢ（个体效应）与 εᵢₜ 构成，一般假设 εᵢₜ 独立同分布且与 uᵢ 不相关。</p>
          `
        },
        {
          title: '10.2 混合回归与固定效应',
          body: `
            <p><b>混合回归</b>假设所有个体回归方程相同（u₁ = u₂ = … = uₙ = α）：</p>
            <div class="math">yᵢₜ = α + xᵢₜ′β + zᵢ′δ + εᵢₜ</div>
            <p>把所有数据放在一起像横截面数据那样 OLS，基本假设是不存在个体效应，须做统计检验。</p>
            <p><b>固定效应</b>允许每个个体有自己的截距，可用<b>组内估计</b>（去均值）或 <b>LSDV</b>（加入个体虚拟变量）实现。由于每个省情况不同，可能存在不随时间而变的遗漏变量，故常考虑固定效应。</p>
            <pre><code>xtset province year
reg y x1 x2 x3                    // 混合回归
xtreg y x2 x3 x4 x5 x6, fe r      // 固定效应，r 为聚类稳健标准误
xtreg y x2 x3 x4 x5 x6, re        // 随机效应</code></pre>
            <div class="callout tip"><b>等价写法</b>　固定效应模型的 <code>, r</code> 选项与 <code>vce(cluster id)</code> 效果相同，都是聚类稳健标准误。</div>
          `
        },
        {
          title: '10.3 豪斯曼检验：FE 还是 RE？',
          body: `
            <p>原假设 H₀: uᵢ 与 xᵢₜ、zᵢ 不相关（随机效应模型正确）。无论原假设成立与否，FE 都是一致的；若 H₀ 成立，RE 一致且比 FE 更有效率。</p>
            <p>若 H₀ 成立，FE 与 RE 估计量共同收敛于真值，二者差距在大样本下消失；差距过大则倾向拒绝 H₀。</p>
            <div class="math">(β̂_FE − β̂_RE)′ [Var(β̂_FE − β̂_RE)]⁻¹ (β̂_FE − β̂_RE) → χ²(K)</div>
            <pre><code>xtreg y x1 x2 x3, fe
estimates store FE
xtreg y x1 x2 x3, re
estimates store RE
hausman FE RE, constant sigmamore</code></pre>
            <div class="callout warn"><b>传统检验的局限</b>　传统豪斯曼检验假设球形扰动项，在异方差下不适用（此时 RE 不再最有效率）。可用非官方命令 <code>xtoverid</code> 做稳健检验：先 <code>quietly xtreg y x, r</code>，再 <code>xtoverid</code>。案例中 Sargan-Hansen 统计量 20.403，p = 0.0010，强烈拒绝随机效应原假设，应选固定效应。</div>
          `
        },
        {
          title: '10.4 课后综合案例',
          body: `
            <p>为估计公共资本对经济增长的贡献，用 task.dta 回归：</p>
            <div class="math">lnyᵢₜ = β₀ + β₁lnk₁ᵢₜ + β₂lnk₂ᵢₜ + β₃laborᵢₜ + β₄unempᵢₜ + uᵢ + εᵢₜ</div>
            <p>其中 y 为州产值，k₁ 为公共资本，k₂ 为私人资本存量，labor 为非农劳动力，unemp 为州失业率；面板变量 state，时间变量 year。</p>
            <p>要求完成：①混合回归并分析 lnk₁ 系数符号、显著性与经济意义；③固定效应组内估计，比较 lnk₁ 系数变化；④固定效应 LSDV 估计并检验个体固定效应；⑤传统豪斯曼检验；⑥稳健豪斯曼检验。</p>
          `
        }
      ],
      exercises: [
        { q: '面板数据模型分为哪三类？混合回归的主要问题是什么？', a: '分为混合模型、固定效应模型、随机效应模型。混合回归把所有个体混在一起做 OLS，忽略个体不可观测异质性；若该异质性与解释变量相关，会导致估计不一致。' },
        { q: '写出个体效应模型并说明复合扰动项的构成。', a: 'yᵢₜ = xᵢₜ′β + zᵢ′δ + uᵢ + εᵢₜ。zᵢ 为不随时间变化的个体特征，xᵢₜ 可随个体与时间变化。复合扰动项为 uᵢ + εᵢₜ，uᵢ 表示个体异质性的截距项（个体效应），εᵢₜ 随个体与时间变化，通常假设独立同分布且与 uᵢ 不相关。' },
        { q: '固定效应模型有哪些估计方法？', a: '组内估计（对每个个体去均值后 OLS）与 LSDV（最小二乘虚拟变量法，加入个体虚拟变量）。两者在大样本下等价；组内估计更便捷，LSDV 可直接检验个体效应是否显著。' },
        { q: '豪斯曼检验的原假设是什么？为什么 FE 总是 Consistent 而 RE 不一定？', a: '原假设 H₀: uᵢ 与 xᵢₜ、zᵢ 不相关，即随机效应模型正确。FE 通过组内变换消掉了不随时间变化的个体效应 uᵢ，无论 H₀ 是否成立都一致；RE 把 uᵢ 放入复合扰动项，只有当 H₀ 成立（uᵢ 与解释变量不相关）时才一致。' },
        { q: '传统豪斯曼检验为什么在异方差下不适用？如何解决？', a: '传统检验假定 H₀ 下 RE 最有效率，这要求扰动项同方差；异方差下 RE 不再最有效率，检验统计量失效。可用异方差稳健的检验，如先 <code>quietly xtreg y x, r</code> 再运行 <code>xtoverid</code>（Sargan-Hansen 统计量）。' },
        { q: '案例中稳健豪斯曼检验 Sargan-Hansen 统计量 20.403，p = 0.0010，应如何决策？', a: 'p = 0.0010 &lt; 0.05，强烈拒绝"个体效应与解释变量不相关"的随机效应原假设，说明 RE 估计不一致，应选择固定效应模型。' },
        { q: '固定效应模型能估计不随时间变化的变量（如性别）的系数吗？为什么？', a: '不能。组内变换会消去所有不随时间变化的个体特征 zᵢ，因此 FE 无法估计其系数；若要估计这类变量的影响，需使用随机效应模型或其它方法（如 Mundlak 设定）。豪斯曼检验统计量自由度 K 也只含随时间变化的解释变量个数。' },
        { q: '面板数据中声明个体变量 province、时间变量 year 的命令是什么？', a: '<code>xtset province year</code>。声明后才能使用滞后算子、差分算子以及 xtreg 等面板命令。' }
      ],
      checklist: [
        '能区分混合模型、固定效应与随机效应模型',
        '能写出个体效应模型并说明复合扰动项',
        '能用 xtreg 做混合回归、组内估计与 LSDV 估计',
        '能说明豪斯曼检验的原假设与决策规则',
        '知道传统检验在异方差下的局限与稳健检验方法'
      ],
      practiceQuestions: [
        '课后题（1）：用 task.dta 做混合回归，分析 ln k₁ 的系数符号、显著性与经济意义。',
        '课后题（3）：对固定效应模型进行组内估计，ln k₁ 的系数符号与显著性是否有变化？',
        '课后题（4）：对固定效应模型进行 LSDV 估计，检验是否存在个体固定效应。',
        '课后题（5）：进行传统的豪斯曼检验，说明原假设与决策规则。',
        '课后题（6）：进行稳健的豪斯曼检验，并与传统检验结果比较。',
        '拓展练习（双向固定效应）：用 gap.dta 设定个体与时间双向固定效应模型，分析城乡收入差距的影响因素，说明为何需要固定时间效应。',
        '思考题：固定效应模型为什么不能估计不随时间变化的变量系数？传统豪斯曼检验在异方差下为何失效？'
      ],
      practiceHints: [
        '先 xtset state year，再 reg lny lnk1 lnk2 labor unemp；从 lnk1 的符号、t 值和 P 值判断显著性，并结合公共资本的经济含义解释。',
        '用 xtreg ..., fe 做组内估计，与混合回归比较 lnk1 系数；想想控制个体不可观测异质性后系数为何会变化。',
        '用 reg lny ... i.state 做 LSDV，再 test 所有个体虚拟变量是否联合为零，据此判断是否存在个体固定效应。',
        '原假设是个体效应与解释变量不相关（RE 正确）；hausman FE RE, constant sigmamore，拒绝则选固定效应。',
        '传统检验在异方差下失效；先 ssc install xtoverid，再 quietly xtreg ..., r 后运行 xtoverid，比较结论。',
        'xtset id year 后用 xtreg Y X2-X6 i.year, fe r；同时固定时间效应可以控制宏观冲击，想想为什么只看个体效应不够。',
        '固定效应的组内变换会消去所有不随时间变化的变量；传统豪斯曼检验假定随机效应最有效率，异方差下这一前提不成立。'
      ],
      stataApplications: [
        {
          title: '面板数据设定与混合回归',
          desc: '声明面板结构，做混合回归并比较个体效应模型。',
          code: 'xtset province year\nreg y x1 x2 x3\nxtreg y x1 x2 x3, fe r\nxtreg y x1 x2 x3, re'
        },
        {
          title: '固定效应与豪斯曼检验',
          desc: '分别估计 FE 与 RE，存储结果后做传统豪斯曼检验。',
          code: 'xtreg y x1 x2 x3, fe\nestimates store FE\nxtreg y x1 x2 x3, re\nestimates store RE\nhausman FE RE, constant sigmamore'
        },
        {
          title: '稳健豪斯曼检验',
          desc: '用 xtoverid 在异方差情形下检验固定效应与随机效应。',
          code: 'ssc install xtoverid\nquietly xtreg y x1 x2 x3, r\nxtoverid'
        }
      ]
    },

    /* ---------------- 第十一章 ---------------- */
    {
      id: 11,
      title: '实证项目课程论文分析',
      icon: '✦',
      desc: '综合之前十章：从选题到模型、数据、检验、结果报告，完成一篇规范实证论文。',
      tags: ['选题', '模型设定', '论文结构', '结果解释'],
      sourceTitle: '第十一章 实证项目的计量经济研究——课程论文分析.pdf',
      sourceUrl: 'https://www.workbuddy.cn/space/d/wZHMZAhwO316BdpkkklWCR',
      practiceTitle: '第十一章案例DO文档',
      practiceUrl: 'https://www.workbuddy.cn/space/d/V1Wh7A0hUCmw4S3s2loejQ',
      goals: [
        '会选择范围适中、数据可得的选题并做好文献回顾',
        '掌握模型设定七项要求与数据处理流程',
        '规范完成估计、检验、调整与结果报告',
        '区分统计显著性、经济显著性与因果解释'
      ],
      sections: [
        {
          title: '11.1 课程论文的六个主要部分',
          body: `
            <ol class="plain">
              <li><b>引言</b>：提出研究问题，说明研究目标、理论意义或应用价值，梳理相关文献并概括研究结论。</li>
              <li><b>理论分析与研究思路</b>：界定核心概念，说明理论机制、影响方向与研究假设。</li>
              <li><b>计量经济模型与估计方法</b>：明确被解释变量、解释变量、控制变量、函数形式、估计方法与检验方法。</li>
              <li><b>数据及处理</b>：说明数据来源、样本范围、变量口径、数据清理与加工过程，报告描述性统计与初步分析。</li>
              <li><b>结果分析</b>：规范报告回归结果，开展经济意义、统计推断和计量经济学检验，解释系数并记录模型调整过程。</li>
              <li><b>结论</b>：总结主要发现，提出与证据相匹配的政策建议，说明研究局限与进一步研究方向。</li>
            </ol>
            <div class="callout tip"><b>选题要点</b>　注意选题的范围大小、数据可得性，做好文献回顾与文献评价，避免题目过大或数据无法支撑。</div>
          `
        },
        {
          title: '11.2 模型设定与数据处理',
          body: `
            <p>模型设定有两条思路：<b>结构模型方法</b>（基于经济理论推导变量关系）与<b>动态建模方法</b>（从数据特征出发逐步建模）。设定需满足七项要求，核心是变量选择有理论依据、函数形式合理、避免设定误差。</p>
            <p>数据来源、数据类型（横截面 / 时间序列 / 面板）与数据处理方式都必须在论文中说明。课件用 auto、educ3、nlsw88 等示例数据演示统计描述、相关矩阵、回归结果存储、返回值读取和 esttab 表格输出。</p>
            <pre><code>sysuse auto, clear
reg price mpg weight
est store m1
reg price mpg weight foreign
est store m2
esttab m1 m2 using result.rtf, replace star(* 0.1 ** 0.05 *** 0.01)</code></pre>
          `
        },
        {
          title: '11.3 估计、检验与调整',
          body: `
            <p>模型设定完成后主要用<b>最小二乘法（OLS）</b>估计参数；经典假设不能满足时，可采用加权最小二乘（WLS）、广义差分、工具变量等替代方法，选择要与数据特征、模型设定和识别条件匹配。</p>
            <p><b>四类主要检验：</b>经济意义检验、统计推断检验、计量经济学检验、模型预测检验。<b>诊断性检验</b>包括变量检验、残差检验与稳定性检验。</p>
            <div class="callout warn"><b>检验与调整不可分离</b>　检验发现的问题要通过调整解决，调整后又必须重新估计和检验。调整可能涉及多重共线性、异方差、自相关、设定误差和测量误差。应坚持理论依据与统计证据相结合，不能只为获得显著结果而反复试错。</div>
            <p>结果分析要记录重新估计、重新检验、重新调整的过程，<b>包括中间未通过检验的结果</b>——这体现研究的规范性与透明度。</p>
          `
        },
        {
          title: '11.4 结果解释与因果边界',
          body: `
            <p>应结合研究目的解释参数体现的变量数量关系，讨论系数符号、大小、统计显著性与经济意义；还可做弹性分析、灵敏度分析，比较不同估计方法的结果差异，说明模型的解释力度及适用边界。</p>
            <div class="callout warn"><b>三种"显著/关系"要分清</b>　统计显著性指系数在统计上异于零；经济显著性指系数大小是否具有经济意义；因果解释需要识别策略支持。不能仅凭回归系数显著就宣称存在因果关系。结论部分的政策建议必须与证据相匹配，并说明局限与进一步研究方向。</div>
          `
        }
      ],
      exercises: [
        { q: '模型设定完成后主要用什么方法估计参数？经典假设不满足时有哪些替代方法？', a: '主要用最小二乘法（OLS）。经典假设不能满足时，可根据问题采用加权最小二乘（WLS）、广义差分、工具变量等方法。估计方法选择应与数据特征、模型设定和识别条件相匹配。' },
        { q: '计量经济模型的主要检验包括哪四类？诊断性检验包括哪些方面？', a: '主要包括经济意义检验、统计推断检验、计量经济学检验和模型预测检验。诊断性检验包括变量检验、残差检验和稳定性检验；变量检验涉及参数约束、遗漏变量和多余变量，残差检验包括正态性、ARCH、White 等。' },
        { q: '经济意义检验检查什么？若系数符号与经济理论预期不一致应如何分析？', a: '检查参数符号、大小及其经济解释是否符合理论和现实经验。若不符，应先检查变量定义与测度、模型设定、数据质量、基本假设和估计方法；这些环节无明显问题时，也应反思原有理论或经验判断是否不完整。' },
        { q: 'R²、t 检验和 F 检验分别提供什么信息？', a: 'R² 反映模型对被解释变量样本变动的解释程度；t 检验用于检验单个参数是否显著异于给定值（通常为零）；F 检验用于检验多个参数的联合约束或模型整体显著性。' },
        { q: '为什么解释变量与随机扰动项相关会使 OLS 估计量不一致？', a: 'OLS 依赖外生性条件 E(u|X)=0。若解释变量与扰动项相关，外生性被破坏，解释变量携带误差项信息，导致 OLS 估计量有偏且不一致，样本量增大也不会消失。' },
        { q: '横截面数据和时间序列数据在残差检验重点上有何不同？', a: '横截面数据重点考察异方差，时间序列数据重点考察自相关。但二者并非互斥：横截面也可能有相关结构，时间序列也可能存在异方差。' },
        { q: '为什么不能把模型检验与模型调整理解为两个完全分离的阶段？', a: '检验发现的问题需要通过调整解决，调整后又必须重新估计和检验，二者相互联系。调整涉及多重共线性、异方差、自相关、设定误差和测量误差等，应坚持理论依据与统计证据结合，不能只为显著结果反复试错。' },
        { q: '研究结果显示报告应包括哪些主要部分？', a: '六个主要部分：①引言；②理论分析与研究思路；③计量经济模型与估计方法；④数据及处理；⑤结果分析；⑥结论。引言说明研究问题与目标，理论分析说明概念、机制与假设，模型与方法部分说明变量、函数形式、估计与检验方法，数据部分说明来源、口径与处理，结果分析规范报告并检验解释，结论总结发现、建议与局限。' },
        { q: '为什么结果分析部分要记录重新估计、重新检验和重新调整的过程，包括未通过检验的中间结果？', a: '这体现实证研究的规范性与透明度，让读者了解模型如何从初始设定逐步改进、每一步调整的依据，便于判断结果可靠性，避免"只报好结果"的选择性偏差。' },
        { q: '结论部分除总结发现外还应包含哪些内容？', a: '应提出与证据相匹配的政策建议，说明研究局限和进一步研究方向。政策建议不能超出证据支持的范围。' },
        { q: '如何区分统计显著性、经济显著性和因果解释？', a: '统计显著性指系数在统计上显著异于零；经济显著性指系数大小具有实际经济意义（如弹性大小）；因果解释则要求满足识别条件、有理论机制支持。回归系数显著只说明统计关联，不足以宣称因果。' },
        { q: '除系数符号和显著性外，还可以从哪些角度解释经济意义？', a: '可开展弹性分析、灵敏度分析，比较不同估计方法的结果差异，讨论系数的大小与现实含义，说明模型的解释力度及适用边界，并结合研究目的阐述变量数量关系。' }
      ],
      checklist: [
        '能选择范围适中、数据可得的选题并做好文献回顾',
        '能写出规范的六部分课程论文结构',
        '能说明模型设定的要求与数据处理的要点',
        '能完成估计、四类检验与必要的模型调整',
        '能区分统计显著性、经济显著性与因果解释'
      ],
      practiceQuestions: [
        '基础层：说明一份实证项目课程论文的结果报告应包括哪六部分，每部分写什么。',
        '基础层：说明选题、文献回顾与文献评价应注意哪些问题。',
        '提高层：说明结构模型方法与动态建模方法的区别，以及模型设定的七项要求。',
        '提高层：说明计量经济模型的四类主要检验与诊断性检验的三个方面。',
        '提高层：为何结果分析要记录重新估计、重新检验、重新调整的过程，包括未通过检验的中间结果？',
        '综合任务（从数据到论文表格）：以 auto 数据为基础，围绕「汽车重量与价格之间的关系」完成一份简短实证分析，依次完成提出问题、变量设定、数据说明、描述性分析、相关性分析、模型估计、模型检验、结果解释、结论与局限九个步骤。',
        '思考题：如何区分统计显著性、经济显著性与因果解释？为什么不能仅凭回归系数显著就宣称存在因果关系？'
      ],
      practiceHints: [
        '六部分是引言、理论分析与研究思路、模型与估计方法、数据及处理、结果分析、结论。逐部分回忆各自要回答什么问题。',
        '选题要范围适中、数据可得；文献回顾要评价而非罗列，指出已有研究的不足和本文的贡献。',
        '结构模型方法从经济理论推导变量关系，动态建模从数据特征出发逐步建模；模型设定要求包括变量有理论依据、函数形式合理等。',
        '四类检验是经济意义、统计推断、计量经济学和模型预测检验；诊断性检验分变量检验、残差检验和稳定性检验。',
        '记录完整调整过程体现研究的透明度与可复核性，避免只报告显著结果造成选择性偏差。',
        '按九步推进：提出问题→变量设定→数据说明→描述性统计→相关矩阵→逐步回归并用 esttab 输出→检验→结果解释→结论与局限。',
        '统计显著性看 P 值，经济显著性看系数大小是否有实际意义，因果解释还要求识别策略；显著相关本身不能证明因果。'
      ],
      stataApplications: [
        {
          title: '描述统计与相关矩阵',
          desc: '报告数据来源、变量口径与描述性统计，做初步分析。',
          code: 'sysuse auto, clear\ndescribe\nsummarize\ncorr price mpg weight'
        },
        {
          title: '多模型估计与结果存储',
          desc: '估计多个模型并用 esttab 输出规范的结果表格。',
          code: 'reg price mpg\nest store m1\nreg price mpg weight\nest store m2\nreg price mpg weight foreign\nest store m3\nesttab m1 m2 m3 using result.rtf, replace star(* 0.1 ** 0.05 *** 0.01)'
        },
        {
          title: '回归诊断与结果解释',
          desc: '在基准模型上做诊断检验，并保存系数与返回值用于报告。',
          code: 'reg price mpg weight\ndisplay _b[weight]\ndisplay _se[weight]\npredict e, resid\nrvfplot, yline(0)\nestat vif'
        }
      ]
    }

  ]
};
