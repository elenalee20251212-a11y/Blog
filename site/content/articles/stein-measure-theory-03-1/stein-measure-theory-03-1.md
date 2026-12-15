---
title: Real Analysis 第三章 1 积分的微分
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 12
---

# 3 微分与积分

*极大问题：这个问题用板球（或其他记录一系列得分并计算平均分的游戏）的语言来表述，最容易理解。* ——G. H. Hardy 与 J. E. Littlewood，1930

在微积分发展的早期，人们已经认识到微分与积分互为逆运算。这里我们要在前几章所研究的一般理论框架内重新考察这一基本思想。我们的目标是在此框架下表述并证明微积分基本定理，同时发展其中涉及的一些概念。为此，我们将回答两个问题，它们分别体现了微分与积分互逆关系的两种表达方式。

第一个问题可表述如下：

- 设 $f$ 在 $[a,b]$ 上可积，且 $F$ 是它的不定积分 $F(x)=\int_a^x f(y)\,dy$。这是否意味着 $F$ 可微（至少对几乎处处的 $x$ 可微），并且 $F'=f$？

我们将看到，对这个问题的肯定回答依赖一些应用广泛、并不局限于一维情形的思想。

对于第二个问题，我们把微分与积分的次序反过来。

- 对 $[a,b]$ 上的函数 $F$，什么条件能保证 $F'(x)$ 几乎处处存在、该导函数可积，并且$$F(b)-F(a)=\int_a^b F'(x)\,dx\ ?$$与第一个问题相比，我们将从较窄的角度考察这个问题，但它所引出的议题深刻，结论影响深远。特别地，我们将发现这个问题与曲线的可求长性相联系，并以此为例证明平面上的一般等周不等式。

## 1 积分的微分

先研究第一个问题，即积分的微分。设 $f$ 定义在 $[a,b]$ 上且在此区间可积，令$$F(x)=\int_a^x f(y)\,dy,\qquad a\le x\le b.$$为研究 $F'(x)$，回忆导数定义为差商$$\frac{F(x+h)-F(x)}{h}\qquad\text{当 }h\to0$$的极限。以 $h>0$ 为例，此差商可写成$$\frac1h\int_x^{x+h}f(y)\,dy =\frac1{|I|}\int_I f(y)\,dy,$$其中记 $I=(x,x+h)$，$|I|$ 表示该区间的长度。注意，上式是 $f$ 在 $I$ 上的“平均值”；当 $|I|\to0$ 时，我们或许可以期待这些平均值趋于 $f(x)$。稍作改写，问题变成：对合适的点 $x$，是否有$$\lim_{\substack{|I|\to0\\x\in I}}\frac1{|I|}\int_I f(y)\,dy=f(x)?$$在高维情形也可以提出类似问题，只需将区间推广为适当的集合。首先研究集合为包含 $x$ 的球 $B$ 的情形，以体积 $m(B)$ 替代一维区间的长度 $|I|$。稍后会看到，由此特殊情形可推出对于更一般的集合族也有类似结果；这些集合具有有界的“偏心率”。

据此，我们在 $\mathbb{R}^d$（$d\ge1$）上重新表述第一个问题。若 $f$ 在 $\mathbb{R}^d$ 上可积，是否有$$\lim_{\substack{m(B)\to0\\x\in B}}\frac1{m(B)}\int_Bf(y)\,dy=f(x) \qquad\text{对几乎所有 }x,$$其中极限沿着包含 $x$ 且体积趋于零的开球 $B$ 取？

我们称之为**平均问题**。注意，$\mathbb{R}^d$ 中半径为 $r$ 的任意球 $B$ 满足 $m(B)=v_dr^d$，其中 $v_d$ 是单位球的测度（见上一章练习 14）。显然，若 $f$ 在 $x$ 点连续，则上述极限确实收敛到 $f(x)$。事实上，给定 $\epsilon>0$，存在 $\delta>0$，只要 $|x-y|<\delta$ 就有 $|f(x)-f(y)|<\epsilon$。由于$$f(x)-\frac1{m(B)}\int_Bf(y)\,dy =\frac1{m(B)}\int_B\bigl(f(x)-f(y)\bigr)\,dy,$$当 $B$ 是半径小于 $\delta/2$ 且包含 $x$ 的球时，$$\left|f(x)-\frac1{m(B)}\int_Bf(y)\,dy\right| \le\frac1{m(B)}\int_B|f(x)-f(y)|\,dy<\epsilon.$$

平均问题的答案是肯定的。为证明这个定性结论，需要对 $f$ 的平均值整体行为作定量估计。我们将通过 $|f|$ 的极大平均值来完成，现转向这一概念。

### 1.1 Hardy–Littlewood 极大函数

下文的极大函数最初由 Hardy 与 Littlewood 在一维情形中研究。他们似乎是在琢磨板球击球手如何安排得分才能使自己的满足感最大时，想到研究这个函数。相关概念后来显示出在分析学中的普遍意义。定义如下。

若 $f$ 在 $\mathbb{R}^d$ 上可积，定义其**极大函数** $f^*$ 为$$f^*(x)=\sup_{x\in B}\frac1{m(B)}\int_B|f(y)|\,dy,\qquad x\in\mathbb{R}^d,$$其中上确界取遍所有包含点 $x$ 的球。换言之，我们把平均问题中的极限改为上确界，并将 $f$ 换成绝对值 $|f|$。

**定理 1.1**：设 $f$ 在 $\mathbb{R}^d$ 上可积，则：

- (i) $f^*$ 可测；
- (ii) $f^*(x)<\infty$ 几乎处处；
- (iii) 对所有 $\alpha>0$，$f^*$ 满足$$m(\{x\in\mathbb{R}^d:f^*(x)>\alpha\}) \le\frac{A}{\alpha}\|f\|_{L^1(\mathbb{R}^d)},\quad (1)$$其中 $A=3^d$，$\|f\|_{L^1(\mathbb{R}^d)}=\int_{\mathbb{R}^d}|f(x)|\,dx$。

证明之前，先说明结论 (iii) 的意义。我们将看到 $f^*(x)\ge|f(x)|$ 几乎处处；结论 (iii) 的效果是，从整体上说 $f^*$ 不会比 $|f|$ 大太多。由此看来，我们原本希望根据 $f$ 可积推出 $f^*$ 可积，但事实并非如此；结论 (iii) 是目前所能得到的最佳替代（见练习 4、5）。

形如式 (1) 的不等式称为**弱型不等式**，因为它弱于相应的 $L^1$ 范数不等式。这一点可由切比雪夫不等式看出（第二章练习 9）：对任意可积函数 $g$，$$m(\{x:|g(x)|>\alpha\})\le\frac1\alpha\|g\|_{L^1(\mathbb{R}^d)} \qquad\text{对所有 }\alpha>0.$$还应指出，式 (1) 中 $A$ 的具体取值对我们并不重要；重要的是该常数与 $\alpha$ 和 $f$ 无关。

定理中唯一简单的断言是 $f^*$ 可测。事实上，集合 $E_\alpha=\{x\in\mathbb{R}^d:f^*(x)>\alpha\}$ 是开集：若 $\bar x\in E_\alpha$，就存在一个包含 $\bar x$ 的球 $B$，使$$\frac1{m(B)}\int_B|f(y)|\,dy>\alpha.$$当 $x$ 充分接近 $\bar x$ 时，$x$ 也属于 $B$，故 $x\in E_\alpha$。

$f^*$ 的另外两条性质较深，其中 (ii) 可由 (iii) 推出。事实上，$$\{x:f^*(x)=\infty\}\subset\{x:f^*(x)>\alpha\}$$对所有 $\alpha$ 都成立。令 $\alpha\to\infty$，由第三条可得 $m(\{x:f^*(x)=\infty\})=0$。

不等式 (1) 的证明依赖 Vitali 覆盖论证的一个初等版本。<sup>1</sup>

**引理 1.2**：设 $\mathcal B=\{B_1,B_2,\ldots,B_N\}$ 是 $\mathbb{R}^d$ 中有限个开球组成的集合族。则存在其子族 $B_{i_1},B_{i_2},\ldots,B_{i_k}$，这些球两两不交，并满足$$m\left(\bigcup_{\ell=1}^{N}B_\ell\right) \le3^d\sum_{j=1}^{k}m(B_{i_j}).$$粗略地说，总能从原球族中选出两两不交的子族，使其覆盖原并集所覆盖区域的一定比例。

*证明*：下面的构造性论证依赖一个简单观察：若球 $B,B'$ 相交，且 $B'$ 的半径不大于 $B$ 的半径，则 $B'$ 包含在以 $B$ 球心为中心、半径为 $B$ 三倍的球 $\widetilde B$ 中。

首先在 $\mathcal B$ 中取半径最大的球 $B_{i_1}$，随后从 $\mathcal B$ 中删去 $B_{i_1}$ 以及所有与 $B_{i_1}$ 相交的球。因此被删去的球都包含在与 $B_{i_1}$ 同心、半径为其三倍的球 $\widetilde B_{i_1}$ 中。剩余的球组成新的集合族 $\mathcal B'$；对它重复此过程：选取其中半径最大的球 $B_{i_2}$，并从 $\mathcal B'$ 中删去该球及所有与之相交的球。如此继续，至多经过 $N$ 步，得到两两不交的球 $B_{i_1},B_{i_2},\ldots,B_{i_k}$。

最后证明该子族满足引理中的不等式。记 $\widetilde B_{i_j}$ 为与 $B_{i_j}$ 同心、半径为其三倍的球。原球族中的每个球 $B$ 都与某个 $B_{i_j}$ 相交，且半径不大于 $B_{i_j}$，所以 $B\subset\widetilde B_{i_j}$。于是

$$

\begin{aligned}
m\left(\bigcup_{\ell=1}^{N}B_\ell\right)
&\le m\left(\bigcup_{j=1}^{k}\widetilde B_{i_j}\right)\\
&\le\sum_{j=1}^{k}m(\widetilde B_{i_j})
=3^d\sum_{j=1}^{k}m(B_{i_j}).
\end{aligned}
$$

最后一步用了 $\mathbb{R}^d$ 中集合按 $\delta>0$ 伸缩后，Lebesgue 测度乘以 $\delta^d$ 这一事实。$\square$

<sup>1</sup> 下一个引理是微分理论中一系列覆盖论证的第一个；另见引理 3.9 及其推论，以及覆盖断言更为隐含的引理 3.5。

![球 B、其三倍同心球 B̃ 与相交球 B′](images/第三章-图1.png)

图 1：球 $B$ 与 $\widetilde B$。

现在可以证明定理 1.1 的 (iii)。令 $E_\alpha=\{x:f^*(x)>\alpha\}$。对每个 $x\in E_\alpha$，存在包含 $x$ 的球 $B_x$，使得$$\frac1{m(B_x)}\int_{B_x}|f(y)|\,dy>\alpha.$$因而每个这样的球 $B_x$ 都满足$$m(B_x)<\frac1\alpha\int_{B_x}|f(y)|\,dy.\quad (2)$$固定 $E_\alpha$ 的一个紧子集 $K$。由于 $\bigcup_{x\in E_\alpha}B_x$ 覆盖 $K$，可以从中选出有限子覆盖 $K\subset\bigcup_{\ell=1}^{N}B_\ell$。由覆盖引理，存在两两不交的子族 $B_{i_1},\ldots,B_{i_k}$，使得$$m\left(\bigcup_{\ell=1}^{N}B_\ell\right) \le3^d\sum_{j=1}^{k}m(B_{i_j}).\quad (3)$$这些球两两不交，并满足式 (2)、(3)，所以

$$

\begin{aligned}
m(K)
&\le m\left(\bigcup_{\ell=1}^{N}B_\ell\right)
\le3^d\sum_{j=1}^{k}m(B_{i_j})\\
&\le\frac{3^d}{\alpha}\sum_{j=1}^{k}\int_{B_{i_j}}|f(y)|\,dy
=\frac{3^d}{\alpha}\int_{\bigcup_{j=1}^{k}B_{i_j}}|f(y)|\,dy\\
&\le\frac{3^d}{\alpha}\int_{\mathbb{R}^d}|f(y)|\,dy.
\end{aligned}
$$

该不等式对 $E_\alpha$ 的每个紧子集 $K$ 都成立，故极大算子的弱型不等式得证。$\square$

### 1.2 Lebesgue 微分定理

极大函数的估计现在给出平均问题的解答。

**定理 1.3**：若 $f$ 在 $\mathbb{R}^d$ 上可积，则$$\lim_{\substack{m(B)\to0\\x\in B}}\frac1{m(B)}\int_Bf(y)\,dy=f(x) \qquad\text{对几乎所有 }x.\quad (4)$$

*证明*：只需证明对每个 $\alpha>0$，集合$$E_\alpha= \left\{x:\limsup_{\substack{m(B)\to0\\x\in B}} \left|\frac1{m(B)}\int_Bf(y)\,dy-f(x)\right|>2\alpha\right\}$$测度为零。因为此时集合 $E=\bigcup_{n=1}^{\infty}E_{1/n}$ 测度为零，而式 (4) 对 $E^c$ 中所有点成立。

固定 $\alpha$。回忆第二章定理 2.4：对每个 $\epsilon>0$，可选取紧支集连续函数 $g$，使得 $\|f-g\|_{L^1(\mathbb{R}^d)}<\epsilon$。如前所述，$g$ 的连续性推出$$\lim_{\substack{m(B)\to0\\x\in B}}\frac1{m(B)}\int_Bg(y)\,dy=g(x) \qquad\text{对所有 }x.$$

将差 $\frac1{m(B)}\int_Bf(y)\,dy-f(x)$ 写成$$\frac1{m(B)}\int_B(f(y)-g(y))\,dy +\left(\frac1{m(B)}\int_Bg(y)\,dy-g(x)\right) +g(x)-f(x)$$便得到$$\limsup_{\substack{m(B)\to0\\x\in B}} \left|\frac1{m(B)}\int_Bf(y)\,dy-f(x)\right| \le(f-g)^*(x)+|g(x)-f(x)|,$$其中上标 $*$ 表示极大函数。因此，令$$F_\alpha=\{x:(f-g)^*(x)>\alpha\}, \qquad G_\alpha=\{x:|f(x)-g(x)|>\alpha\},$$则 $E_\alpha\subset F_\alpha\cup G_\alpha$。这是因为对正数 $u_1,u_2$，若 $u_1+u_2>2\alpha$，则至少有一个 $u_i>\alpha$。一方面，切比雪夫不等式给出$$m(G_\alpha)\le\frac1\alpha\|f-g\|_{L^1(\mathbb{R}^d)};$$另一方面，极大函数的弱型估计给出$$m(F_\alpha)\le\frac A\alpha\|f-g\|_{L^1(\mathbb{R}^d)}.$$由于选取 $g$ 时使 $\|f-g\|_{L^1(\mathbb{R}^d)}<\epsilon$，所以$$m(E_\alpha)\le\frac A\alpha\epsilon+\frac1\alpha\epsilon.$$ $\epsilon$ 任意，故 $m(E_\alpha)=0$，定理得证。$\square$

注意，将定理应用于 $|f|$ 立即得到 $f^*(x)\ge|f(x)|$ 几乎处处，其中 $f^*$ 是极大函数。

到目前为止，我们一直假设 $f$ 可积。对于可微性这种“局部”概念，这个“整体”假设略显不合适。Lebesgue 定理中取极限时，球向点 $x$ 缩小，因此 $f$ 远离 $x$ 时的行为无关紧要。于是预期只假设 $f$ 在每个球上可积，结论仍成立。

精确地说，若 $f$ 是 $\mathbb{R}^d$ 上的可测函数，并且对每个球 $B$，函数 $f(x)\chi_B(x)$ 都可积，则称 $f$**局部可积**。全体局部可积函数组成的空间记作 $L^1_{\mathrm{loc}}(\mathbb{R}^d)$。粗略地说，一个函数在无穷远处的行为不会影响它的局部可积性。例如，$e^{|x|}$ 和 $|x|^{-1/2}$ 都局部可积，但在 $\mathbb{R}^d$ 上不可积。

显然，上一定理的结论在较弱的局部可积假设下仍成立。

**定理 1.4**：若 $f\in L^1_{\mathrm{loc}}(\mathbb{R}^d)$，则$$\lim_{\substack{m(B)\to0\\x\in B}}\frac1{m(B)}\int_Bf(y)\,dy=f(x) \qquad\text{对几乎所有 }x.$$

这一结果的第一个应用揭示了可测集的一个有趣性质。若 $E$ 是可测集，且 $x\in\mathbb{R}^d$，当$$\lim_{\substack{m(B)\to0\\x\in B}}\frac{m(B\cap E)}{m(B)}=1$$时，称 $x$ 是 $E$ 的 **Lebesgue 密度点**。粗略地说，这表示 $x$ 周围的小球几乎完全被 $E$ 覆盖。更准确地说，对每个接近 1 且小于 1 的 $\alpha$，以及包含 $x$ 的任意充分小的球 $B$，都有$$m(B\cap E)\ge\alpha m(B).$$因此 $E$ 至少覆盖了 $B$ 的比例 $\alpha$。

将定理 1.4 应用于 $E$ 的特征函数，立即得到：

**推论 1.5**：设 $E\subset\mathbb{R}^d$ 可测，则：

- (i) 几乎每个 $x\in E$ 都是 $E$ 的密度点；
- (ii) 几乎每个 $x\notin E$ 都不是 $E$ 的密度点。

下面考虑一种对可积函数有用、可替代逐点连续性的概念。若 $f$ 在 $\mathbb{R}^d$ 上局部可积，则 $f$ 的**Lebesgue 集**由所有满足下列条件的点 $x\in\mathbb{R}^d$ 构成：$f(x)$ 有限，且$$\lim_{\substack{m(B)\to0\\x\in B}}\frac1{m(B)} \int_B|f(y)-f(x)|\,dy=0.$$

对此定义，先作两个简单观察。第一，若 $f$ 在 $x$ 处连续，则 $x$ 属于 $f$ 的 Lebesgue 集。第二，若 $x$ 属于 $f$ 的 Lebesgue 集，则$$\lim_{\substack{m(B)\to0\\x\in B}}\frac1{m(B)}\int_Bf(y)\,dy=f(x).$$

**推论 1.6**：若 $f$ 在 $\mathbb{R}^d$ 上局部可积，则几乎每个点都属于 $f$ 的 Lebesgue 集。

*证明*：将定理 1.4 应用于函数 $|f(y)-r|$，可知对每个有理数 $r$，存在零测集 $E_r$，使得$$\lim_{\substack{m(B)\to0\\x\in B}}\frac1{m(B)} \int_B|f(y)-r|\,dy=|f(x)-r|\qquad\text{只要 }x\notin E_r.$$令 $E=\bigcup_{r\in\mathbb{Q}}E_r$，则 $m(E)=0$。现在设 $x\notin E$ 且 $f(x)$ 有限。给定 $\epsilon>0$，可取有理数 $r$ 使 $|f(x)-r|<\epsilon$。由于$$\frac1{m(B)}\int_B|f(y)-f(x)|\,dy \le\frac1{m(B)}\int_B|f(y)-r|\,dy+|f(x)-r|,$$必有$$\limsup_{\substack{m(B)\to0\\x\in B}}\frac1{m(B)} \int_B|f(y)-f(x)|\,dy\le2\epsilon.$$因此 $x$ 属于 $f$ 的 Lebesgue 集，推论得证。$\square$

**注记**：回忆第二章第 2 节的定义，$L^1(\mathbb{R}^d)$ 的元素实际上是等价类：两个函数若在零测集以外相同，就视为等价。值得注意的是，平均值 (4) 收敛到某个极限的点集与 $f$ 所选代表元无关，因为$$\int_Bf(y)\,dy=\int_Bg(y)\,dy$$只要 $f,g$ 等价。但 $f$ 的 Lebesgue 集确实依赖于所考虑的具体代表元。

我们将看到，函数的 Lebesgue 集具有普遍性：在该集合的点处，可以通过多种平均方式恢复函数值。下面将证明，对推广球的一类集合取平均，以及对恒等逼近取卷积，都有这一结论。

目前微分理论使用的是球上的平均。正如前面提到的，也可以问对其他集合族（例如正方体或矩形）是否有类似结论。答案从根本上取决于集合族的几何性质。现在说明，对正方体（更一般地，对偏心率有界的集合族），上述结果仍成立；但对全体矩形，几乎处处极限存在这一结论和弱型不等式均不成立（见问题 8）。

若集合族 $\{U_\alpha\}$ 满足：存在常数 $c>0$，使得对每个 $U_\alpha$，都存在球 $B$ 满足$$x\in B,\qquad U_\alpha\subset B,\qquad m(U_\alpha)\ge c\,m(B),$$则称集合族 $\{U_\alpha\}$ **正规地收缩到 $x$**（或称在 $x$ 处具有有界偏心率）。因此 $U_\alpha$ 包含在 $B$ 中，而其测度与 $B$ 的测度可比。例如，所有包含 $x$ 的开正方体所成的集合族都正规地收缩到 $x$。但当 $d\ge2$ 时，所有包含 $x$ 的开矩形所成的集合族并不如此，因为其中可以有非常扁长的矩形。

**推论 1.7**：设 $f$ 在 $\mathbb{R}^d$ 上局部可积。若集合族 $\{U_\alpha\}$ 正规地收缩到 $x$，则对 $f$ 的 Lebesgue 集中的每个点 $x$，$$\lim_{\substack{m(U_\alpha)\to0\\x\in U_\alpha}} \frac1{m(U_\alpha)}\int_{U_\alpha}f(y)\,dy=f(x).$$

证明立即来自以下观察：若 $x\in B$、$U_\alpha\subset B$ 且 $m(U_\alpha)\ge c\,m(B)$，则$$\frac1{m(U_\alpha)}\int_{U_\alpha}|f(y)-f(x)|\,dy \le\frac1{c\,m(B)}\int_B|f(y)-f(x)|\,dy.$$
