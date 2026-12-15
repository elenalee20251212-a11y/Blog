---
title: Real Analysis 第七章 导言与 1 Hausdorff 测度
date: 2026-10-20T21:28:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 43
---

# 7 Hausdorff 测度与分形

“Carathéodory 对 Lebesgue 测度论作了一个极其简单的推广，尤其使他能够定义 $q$ 维空间中集合的 $p$ 维测度。下文将作一项小小的补充……澄清 $p$ 维测度的概念，并立即将其推广到非整数 $p$，由此产生分数维集合。”

——F. Hausdorff，1919

“Fractal 一词由我取自拉丁形容词 *fractus*。与之相应的拉丁动词 *frangere* 意为‘打碎’：创造不规则的碎片。”

——B. Mandelbrot，1977

对集合几何性质作深入研究，常常需要分析其范围或“质量”，而这超出了 Lebesgue 测度所能表达的范围。此时，集合的维数（可以是分数）及与之相关的测度便起着关键作用。

有两个初步想法有助于直观理解集合的维数。第一个可从集合在伸缩下如何复制来理解。给定集合 $E$，假设对某个正数 $n$，有 $nE=E_1\cup\cdots\cup E_m$，其中 $E_j$ 是 $E$ 的 $m$ 个本质上互不相交且全等的复制。注意，若 $E$ 是线段，则 $m=n$；若 $E$ 是正方形，则 $m=n^2$；若 $E$ 是立方体，则 $m=n^3$；依此类推。因此，更一般地，我们可能会说，当 $m=n^\alpha$ 时，$E$ 的维数为 $\alpha$。注意，若 $E$ 是区间 $[0,1]$ 中的 Cantor 集 $C$，则 $3C$ 由 $C$ 的两个复制组成，一个位于 $[0,1]$，另一个位于 $[2,3]$。此处 $n=3$、$m=2$，由此会得出 Cantor 集的维数为 $\log2/\log3$。

另一种方法适用于不一定可求长的曲线。取曲线 $\Gamma=\{\gamma(t):a\leq t\leq b\}$。对每个 $\epsilon>0$，考虑所有从 $\gamma(a)$ 连到 $\gamma(b)$ 的折线，其顶点依次落在 $\Gamma$ 上，并且每条线段的长度都不超过 $\epsilon$。记 $\#(\epsilon)$ 为此类折线所需线段数的最小值。若当 $\epsilon\to0$ 时 $\#(\epsilon)\approx\epsilon^{-1}$，则 $\Gamma$ 可求长。不过，$\#(\epsilon)$ 可能比 $\epsilon^{-1}$ 增长得快得多。若 $\#(\epsilon)\approx\epsilon^{-\alpha}$，其中 $\alpha>1$，那么仿照前例，自然会说 $\Gamma$ 的维数为 $\alpha$。这些考量也与其他科学领域有关。例如，在研究如何测定一个国家的边境线或海岸线长度时，L. F. Richardson 发现，英国西海岸长度遵循经验定律 $\#(\epsilon)\approx\epsilon^{-\alpha}$，其中 $\alpha$ 约为 $1.5$。于是可以认为，这段海岸具有分数维数！

虽然可以用多种方法使上述某些启发式概念精确化，但适用范围最广、灵活性最高的理论是 Hausdorff 测度与 Hausdorff 维数理论。或许这一理论最优雅、最简单的例子，是将其应用于一大类自相似集合；我们首先讨论这一主题。其中包括 von Koch 型曲线，它们的维数可以介于 $1$ 与 $2$ 之间。

接下来讨论一个填满空间的曲线，它大体属于自我复制构造的范畴。这种曲线本身很有趣，其性质还揭示了一个重要事实：从测度论角度看，单位区间与单位正方形是相同的。

最后一个主题性质不同。它从如下意外的正则性发现开始：当 $d\geq3$ 时，$\mathbb R^d$ 的所有有限 Lebesgue 测度子集都具有某种正则性。二维中这一性质不成立，关键反例是 Besicovitch 集。该集合还出现在许多其他问题中。尽管它的测度为零，但这只是临界意义下的零测，因为它的 Hausdorff 维数必为 $2$。

### 1 Hausdorff 测度

这一理论首先引入一种新的体积或质量概念。这种“测度”与贯穿整个主题的维数思想密切相关。更确切地说，按照 Hausdorff 的做法，对每个适当的集合 $E$ 和每个 $\alpha>0$，考虑量 $m_\alpha(E)$，可将其解释为 $E$ 的 $\alpha$ 维质量；此处“维数”一词（暂时）只有直观含义。若 $\alpha$ 大于集合 $E$ 的维数，则 $E$ 的质量可忽略，且 $m_\alpha(E)=0$。若 $\alpha$ 小于 $E$ 的维数，则相较而言 $E$ 很大，因而 $m_\alpha(E)=\infty$。在临界情形，即 $\alpha$ 等于 $E$ 的维数时，$m_\alpha(E)$ 描述集合实际的 $\alpha$ 维大小。

下面两个例子体现了这一思想，稍后会更详细地讨论。首先，回忆区间 $[0,1]$ 中的标准 Cantor 集 $C$ 的 Lebesgue 测度为零。这表示 $C$ 的一维质量或长度为零。不过，我们将证明 $C$ 具有良定义的分数 Hausdorff 维数 $\log2/\log3$，且相应的 Hausdorff 测度为正且有限。另一个例子是平面中的可求长曲线 $\Gamma$。它的二维 Lebesgue 测度为零，这在直观上很清楚，因为它是二维空间中的一维对象。此时 Hausdorff 测度发挥作用：$m_1(\Gamma)$ 不仅有限，而且恰好等于第三章第 3.1 节定义的曲线长度。

我们先考虑相关的外测度，它由覆盖定义；其在 Borel 集上的限制就是所需的 Hausdorff 测度。

对 $\mathbb R^d$ 的任意子集 $E$，定义 $E$ 的 $\alpha$ 维 Hausdorff 外测度为
$$m_\alpha^*(E)=\lim_{\delta\to0}\inf\left\{\sum_k(\operatorname{diam}F_k)^\alpha:E\subset\bigcup_{k=1}^{\infty}F_k,\quad\operatorname{diam}F_k\leq\delta\text{ 对所有 }k\right\},$$
其中 $\operatorname{diam}S$ 表示集合 $S$ 的直径，即 $\sup\{|x-y|:x,y\in S\}$。换言之，对每个 $\delta>0$，考虑用直径小于 $\delta$ 的可数个任意集合覆盖 $E$，并取和 $\sum_k(\operatorname{diam}F_k)^\alpha$ 的下确界。再令这些下确界在 $\delta\to0$ 时的极限为 $m_\alpha^*(E)$。记
$$H_\alpha^\delta(E)=\inf\left\{\sum_k(\operatorname{diam}F_k)^\alpha:E\subset\bigcup_{k=1}^{\infty}F_k,\quad\operatorname{diam}F_k\leq\delta\text{ 对所有 }k\right\}.$$
当 $\delta$ 减小时，$H_\alpha^\delta(E)$ 递增，因此极限
$$m_\alpha^*(E)=\lim_{\delta\to0}H_\alpha^\delta(E)$$
存在，但可能为无穷大。特别地，对每个 $\delta>0$，都有 $H_\alpha^\delta(E)\leq m_\alpha^*(E)$。定义 Hausdorff 外测度时，要求覆盖由直径任意小的集合构成，这一点很重要；其要旨正是定义 $m_\alpha^*(E)=\lim_{\delta\to0}H_\alpha^\delta(E)$。Lebesgue 测度不需要这一要求，但它能确保下面性质 3 中的基本可加性。（另见练习 12。）

伸缩是 Hausdorff 外测度定义的核心。粗略来说，集合的测度按照其维数伸缩。例如，若 $\Gamma$ 是 $\mathbb R^d$ 中长度为 $L$ 的一维光滑曲线，则 $r\Gamma$ 的总长度为 $rL$。若 $Q$ 是 $\mathbb R^d$ 中的立方体，则 $rQ$ 的体积是 $r^d|Q|$。Hausdorff 外测度的定义通过如下事实体现了这一性质：集合 $F$ 伸缩为 $rF$ 时，$(\operatorname{diam}F)^\alpha$ 变为原来的 $r^\alpha$ 倍。这个关键思想会在第 2.2 节自相似集合的研究中再次出现。

先列出 Hausdorff 外测度满足的一些性质。

**性质 1（单调性）**：若 $E_1\subset E_2$，则 $m_\alpha^*(E_1)\leq m_\alpha^*(E_2)$。

这是直接的，因为覆盖 $E_2$ 的任何覆盖也是 $E_1$ 的覆盖。

**性质 2（次可加性）**：对 $\mathbb R^d$ 中任意可数集合族 $\{E_j\}$，
$$m_\alpha^*\left(\bigcup_{j=1}^{\infty}E_j\right)\leq\sum_{j=1}^{\infty}m_\alpha^*(E_j).$$

为证此性质，固定 $\delta$，并对每个 $j$，取 $E_j$ 的一个覆盖 $\{F_{j,k}\}_{k=1}^{\infty}$，使覆盖中集合的直径小于 $\delta$，且
$$\sum_k(\operatorname{diam}F_{j,k})^\alpha\leq H_\alpha^\delta(E_j)+\frac{\epsilon}{2^j}.$$
由于 $\bigcup_{j,k}F_{j,k}$ 是 $E=\bigcup_jE_j$ 的一个覆盖，覆盖集合直径仍小于 $\delta$，所以
$$H_\alpha^\delta(E)\leq\sum_{j=1}^{\infty}H_\alpha^\delta(E_j)+\epsilon\leq\sum_{j=1}^{\infty}m_\alpha^*(E_j)+\epsilon.$$
由于 $\epsilon$ 任意，得到 $H_\alpha^\delta(E)\leq\sum_jm_\alpha^*(E_j)$。令 $\delta\to0$，便得 $m_\alpha^*$ 的可数次可加性。

**性质 3**：若 $d(E_1,E_2)>0$，则 $m_\alpha^*(E_1\cup E_2)=m_\alpha^*(E_1)+m_\alpha^*(E_2)$。

只须证明 $m_\alpha^*(E_1\cup E_2)\geq m_\alpha^*(E_1)+m_\alpha^*(E_2)$，反向不等式由次可加性保证。取 $0<\epsilon<d(E_1,E_2)$。给定 $E_1\cup E_2$ 的任意覆盖 $\{F_1,F_2,\ldots\}$，其中每个集合直径都小于 $\delta$，且 $\delta<\epsilon$，令 $F'_j=E_1\cap F_j$、$F''_j=E_2\cap F_j$。那么 $\{F'_j\}$ 和 $\{F''_j\}$ 分别覆盖 $E_1$、$E_2$，且第一族中的每个集合都与第二族中的每个集合不交。因此
$$\sum_j(\operatorname{diam}F'_j)^\alpha+\sum_i(\operatorname{diam}F''_i)^\alpha\leq\sum_k(\operatorname{diam}F_k)^\alpha.$$
对覆盖取下确界，再令 $\delta\to0$，即得所需不等式。

此时注意到，$m_\alpha^*$ 满足第六章所讨论的度量 Carathéodory 外测度的全部性质。因此，限制在 Borel 集上时，$m_\alpha^*$ 是可数可加测度。于是下文只讨论 Borel 集，并用 $m_\alpha(E)$ 表示 $m_\alpha^*(E)$。测度 $m_\alpha$ 称为 $\alpha$ 维 Hausdorff 测度。

**性质 4**：若 $\{E_j\}$ 是两两不交的 Borel 集列，且 $E=\bigcup_{j=1}^{\infty}E_j$，则
$$m_\alpha(E)=\sum_{j=1}^{\infty}m_\alpha(E_j).$$

对于本章后续内容，不需要上述性质中的完整可加性；我们可以使用一种较弱的形式，其证明初等且不依赖第六章的结果。（见练习 2。）

**性质 5**：Hausdorff 测度在平移下不变，
$$m_\alpha(E+h)=m_\alpha(E),\qquad h\in\mathbb R^d,$$
并在旋转下不变，
$$m_\alpha(rE)=m_\alpha(E),$$
其中 $r$ 是 $\mathbb R^d$ 中的旋转。此外，它按下式伸缩：
$$m_\alpha(\lambda E)=\lambda^\alpha m_\alpha(E),\qquad\lambda>0.$$
这些结论来自以下事实：集合 $S$ 的直径在平移和旋转下不变，且 $\lambda>0$ 时 $\operatorname{diam}(\lambda S)=\lambda\operatorname{diam}(S)$。

下面描述 Hausdorff 测度的其他一系列性质，第一条可直接由定义得到。

**性质 6**：$m_0(E)$ 计算 $E$ 中的点数，而对每个 $\mathbb R$ 中的 Borel 集 $E$，$m_1(E)=m(E)$。（这里 $m$ 表示 $\mathbb R$ 上的 Lebesgue 测度。）

事实上，注意在一维中，每个直径为 $\delta$ 的集合都包含在长度为 $\delta$ 的区间内；而区间的长度等于其 Lebesgue 测度。

一般而言，$\mathbb R^d$ 中的 $d$ 维 Hausdorff 测度与 Lebesgue 测度相差一个常数因子。

**性质 7**：若 $E$ 是 $\mathbb R^d$ 的 Borel 子集，则存在只依赖于维数 $d$ 的常数 $c_d$，使
$$c_dm_d(E)=m(E).$$
其中 $c_d=m(B)/(\operatorname{diam}B)^d$，$B$ 是单位球；注意，$\mathbb R^d$ 中所有球的这个比值都相同，因此 $c_d=v_d/2^d$，其中 $v_d$ 是单位球的体积。该性质的证明依赖所谓等直径不等式：在所有给定直径的集合中，球的体积最大。（见问题 2。）不借助这个几何事实，也可证明以下替代结论。

**性质 7′**：若 $E$ 是 $\mathbb R^d$ 的 Borel 子集，且 $m(E)$ 是其 Lebesgue 测度，则 $m_d(E)\approx m(E)$，更确切地说，
$$c_dm_d(E)\leq m(E)\leq2^dc_dm_d(E).$$

利用第三章练习 26，可对每个 $\epsilon,\delta>0$ 找到由球 $\{B_j\}$ 构成的 $E$ 的覆盖，使 $\operatorname{diam}B_j<\delta$，且 $\sum_jm(B_j)\leq m(E)+\epsilon$。于是
$$H_d^\delta(E)\leq\sum_j(\operatorname{diam}B_j)^d=c_d^{-1}\sum_jm(B_j)\leq c_d^{-1}(m(E)+\epsilon).$$
令 $\delta,\epsilon\to0$，得到 $m_d(E)\leq c_d^{-1}m(E)$。反过来，取 $E\subset\bigcup_jF_j$，使 $\sum_j(\operatorname{diam}F_j)^d\leq m_d(E)+\epsilon$。总可找到以 $F_j$ 中某点为中心、包含 $F_j$ 的闭球 $B_j$，且 $\operatorname{diam}B_j=2\operatorname{diam}F_j$。由于 $E\subset\bigcup_jB_j$，
$$m(E)\leq\sum_jm(B_j)=c_d\sum_j(\operatorname{diam}B_j)^d=2^dc_d\sum_j(\operatorname{diam}F_j)^d\leq2^dc_d(m_d(E)+\epsilon).$$
令 $\epsilon\to0$，得到 $m(E)\leq2^dc_dm_d(E)$。

**性质 8**：若 $m_\alpha^*(E)<\infty$ 且 $\beta>\alpha$，则 $m_\beta^*(E)=0$。若 $m_\alpha^*(E)>0$ 且 $\beta<\alpha$，则 $m_\beta^*(E)=\infty$。

事实上，若 $\operatorname{diam}F\leq\delta$ 且 $\beta>\alpha$，则
$$(\operatorname{diam}F)^\beta=(\operatorname{diam}F)^{\beta-\alpha}(\operatorname{diam}F)^\alpha\leq\delta^{\beta-\alpha}(\operatorname{diam}F)^\alpha.$$
因此
$$H_\beta^\delta(E)\leq\delta^{\beta-\alpha}H_\alpha^\delta(E)\leq\delta^{\beta-\alpha}m_\alpha^*(E).$$
由于 $m_\alpha^*(E)<\infty$ 且 $\beta-\alpha>0$，令 $\delta\to0$ 得到 $m_\beta^*(E)=0$。取逆否命题，即得当 $m_\alpha^*(E)>0$ 且 $\beta<\alpha$ 时 $m_\beta^*(E)=\infty$。

现在作几点由上述性质得到的简单观察。

1. 若 $I$ 是 $\mathbb R^d$ 中有限线段，则 $0<m_1(I)<\infty$。

2. 更一般地，若 $Q$ 是 $\mathbb R^d$ 中的 $k$-维立方体（即 $k$ 个非退化区间与 $d-k$ 个单点的乘积），则 $0<m_k(Q)<\infty$。

3. 若 $O$ 是 $\mathbb R^d$ 中非空开集，则当 $\alpha<d$ 时 $m_\alpha(O)=\infty$。确实，这由 $m_d(O)>0$ 立即得到。

4. 注意总可取 $\alpha\leq d$。这是因为当 $\alpha>d$ 时，$m_\alpha$ 在每个球上都为零，因而在整个 $\mathbb R^d$ 上都为零。
