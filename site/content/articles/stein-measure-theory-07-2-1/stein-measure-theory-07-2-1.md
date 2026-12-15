---
title: Real Analysis 第七章 2.1 Sierpinski 三角形与 von Koch 曲线
date: 2026-10-20T22:12:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 45
---

# 7 Hausdorff 测度与分形

### 2.1 例子（续）

**Sierpinski 三角形**

可以在平面上构造一种类似 Cantor 集的集合。首先取一个实心的闭正三角形 $S_0$，边长为 $1$。第一步，删去图 1 中阴影所示的开正三角形。

![Sierpinski 三角形的构造](images/第七章-图1-Sierpinski三角形构造.png)

图 1：Sierpinski 三角形的构造。

这样留下三个闭三角形，它们的并记为 $S_1$。每个三角形的尺度是原三角形（或称母三角形）$S_0$ 的一半；这些较小的闭三角形称为第一代，$S_1$ 中的三角形是母三角形 $S_0$ 的子三角形。第二步，在第一代的每个三角形中重复这一过程。每个这样的三角形都有三个第二代子三角形。记 $S_2$ 为第二代三角形的并。（原文写“三个第二代三角形”；按每个第一代三角形各产生三个子三角形的构造，此处应指第二代全部 $3^2$ 个三角形。）继续重复这一过程，得到紧集列 $S_k$，满足：

(a) 每个 $S_k$ 都是 $3^k$ 个边长为 $2^{-k}$ 的闭正三角形之并。（这些就是第 $k$ 代的三角形。）

(b) $\{S_k\}$ 是递减的紧集列，即对所有 $k\geq0$，$S_{k+1}\subset S_k$。

Sierpinski 三角形 $S$ 是如下紧集：
$$S=\bigcap_{k=0}^{\infty}S_k$$
的紧集。

**定理 2.5**：Sierpinski 三角形 $S$ 具有严格 Hausdorff 维数 $\alpha=\log3/\log2$。

由构造立即得到 $m_\alpha(S)\leq1$。给定 $\delta>0$，取 $K$ 使得 $2^{-K}<\delta$。由于 $S_K$ 覆盖 $S$，且由 $3^K$ 个直径为 $2^{-K}<\delta$ 的三角形组成，
$$H_\alpha^\delta(S)\leq3^K(2^{-K})^\alpha.$$
由于 $2^\alpha=3$，有 $H_\alpha^\delta(S)\leq1$，故 $m_\alpha(S)\leq1$。

不等式 $m_\alpha(S)>0$ 更微妙。为证此点，需要在构造 $S$ 时出现的每个三角形中选取一个特殊点。约定每个三角形的左下顶点为它的“顶点”。这样，第 $k$ 代共有 $3^k$ 个顶点。以下论证基于一个重要事实：所有这些顶点都属于 $S$。

设 $S\subset\bigcup_{j=1}^{\infty}F_j$，且 $\operatorname{diam}F_j<\delta$。我们要证明存在常数 $c>0$，使得
$$\sum_j(\operatorname{diam}F_j)^\alpha\geq c.$$
显然，每个 $F_j$ 都包含于一个直径为其两倍的球内。因此，将 $2\delta$ 替换为 $\delta$，并利用 $S$ 的紧致性，只须证明：若 $S\subset\bigcup_{j=1}^{N}B_j$，其中 $\mathcal B=\{B_j\}_{j=1}^{N}$ 是直径小于 $\delta$ 的有限个球，则
$$\sum_{j=1}^{N}(\operatorname{diam}B_j)^\alpha\geq c>0.$$
考虑 $B_j$ 的最小直径，并选取 $k$，使
$$2^{-k}\leq\min_{1\leq j\leq N}\operatorname{diam}B_j<2^{-k+1}.$$

**引理 2.6**：设 $B$ 是覆盖 $\mathcal B$ 中满足某个 $\ell\leq k$ 下式的球：
$$2^{-\ell}\leq\operatorname{diam}B<2^{-\ell+1}.$$
则 $B$ 至多包含 $c3^{k-\ell}$ 个第 $k$ 代顶点。

本章继续采用常见约定，以 $c,c',\ldots$ 表示取值无关紧要且可能随处改变的通用常数。还用 $A\approx B$ 表示 $A,B$ 可比较，即对适当常数 $c,c'$ 有 $cB\leq A\leq c'B$。

*引理 2.6 的证明*：令 $B^*$ 为与 $B$ 同心、直径为 $B$ 的三倍的球。设 $\triangle_k$ 是一个第 $k$ 代三角形，其顶点 $v$ 位于 $B$ 中。若 $\triangle'_{\ell}$ 是包含 $\triangle_k$ 的第 $\ell$ 代三角形，则由于 $\operatorname{diam}B\geq2^{-\ell}$，
$$v\in\triangle_k\subset\triangle'_{\ell}\subset B^*,$$
如图 2 所示。

![引理 2.6 中的几何配置](images/第七章-图2-引理2.6几何配置.png)

图 2：引理 2.6 中的几何配置。

接下来存在正数 $c$，使得 $B^*$ 至多包含 $c$ 个第 $\ell$ 代三角形。这是因为第 $\ell$ 代三角形的内部互不相交、面积为 $c'4^{-\ell}$，而 $B^*$ 的面积至多为 $c''4^{-\ell}$。最后，每个 $\triangle'_\ell$ 包含 $3^{k-\ell}$ 个第 $k$ 代三角形，因此 $B$ 至多包含 $c3^{k-\ell}$ 个第 $k$ 代三角形的顶点。

为完成 $\sum_{j=1}^{N}(\operatorname{diam}B_j)^\alpha\geq c>0$ 的证明，注意
$$\sum_{j=1}^{N}(\operatorname{diam}B_j)^\alpha\geq\sum_\ell N_\ell2^{-\ell\alpha},$$
其中 $N_\ell$ 表示 $\mathcal B$ 中满足 $2^{-\ell}\leq\operatorname{diam}B_j\leq2^{-\ell+1}$ 的球的个数。由引理可知，$\mathcal B$ 至多覆盖 $c\sum_\ell N_\ell3^{k-\ell}$ 个第 $k$ 代三角形的顶点。由于第 $k$ 代的全部 $3^k$ 个顶点都属于 $S$，且都必须被覆盖，因此 $c\sum_\ell N_\ell3^{k-\ell}\geq3^k$。于是
$$\sum_\ell N_\ell3^{-\ell}\geq c.$$
回忆 $\alpha$ 的定义给出 $2^{-\ell\alpha}=3^{-\ell}$，因此
$$\sum_{j=1}^{N}(\operatorname{diam}B_j)^\alpha\geq c,$$
如所需。$\square$

我们再举一个与 Cantor 集和 Sierpinski 三角形具有相似性质的例子。它是 von Koch 于 1904 年发现的曲线。

**von Koch 曲线**

考虑单位区间 $K_0=[0,1]$，可将其看作 $xy$ 平面中 $x$ 轴上的线段。再考虑图 3 所示的折线路径 $K_1$，它由四条等长线段构成，每段长度为 $1/3$。

![von Koch 曲线构造的前几个阶段](images/第七章-图3-vonKoch曲线构造.png)

图 3：von Koch 曲线构造的前几个阶段。

令 $K_1(t)$（$0\leq t\leq1$）表示 $K_1$ 的等速参数化。也就是说，当 $t$ 从 $0$ 变到 $1/4$ 时，点 $K_1(t)$ 沿第一条线段运动；当 $t$ 从 $1/4$ 变到 $1/2$ 时，它沿第二条线段运动，依此类推。特别地，$K_1(\ell/4)$（$0\leq\ell\leq4$）对应 $K_1$ 的五个顶点。

构造的第二阶段中，对第一阶段的每条线段，都重复以相应折线替换它的过程，得到图 3 所示的多边形曲线 $K_2$。它有 $16=4^2$ 条线段，每条长度为 $1/9=3^{-2}$。取 $K_2(t)$（$0\leq t\leq1$）为 $K_2$ 的等速参数化。注意，$K_2(\ell/4^2)$（$0\leq\ell\leq4^2$）给出它的所有顶点；$K_1$ 的顶点也属于 $K_2$，并且
$$K_2(\ell/4)=K_1(\ell/4),\qquad0\leq\ell\leq4.$$

如此无限重复，得到连续多边形曲线列 $\{K_j\}$，其中 $K_j$ 由 $4^j$ 条线段组成，每条长度为 $3^{-j}$。若 $K_j(t)$（$0\leq t\leq1$）是 $K_j$ 的等速参数化，则其顶点恰位于 $K_j(\ell/4^j)$，并且当 $j'\geq j$ 时，
$$K_{j'}(\ell/4^j)=K_j(\ell/4^j),\qquad0\leq\ell\leq4^j.$$

当 $j\to\infty$ 时，多边形折线 $K_j$ 趋于 von Koch 曲线 $K$。事实上，对所有 $0\leq t\leq1$、$j\geq0$，都有
$$|K_{j+1}(t)-K_j(t)|\leq3^{-j}.$$
当 $j=0$ 时这一点显然成立；考虑第 $j$ 阶构造的方式，可归纳得到一般情形。由于
$$K_J(t)=K_1(t)+\sum_{j=1}^{J-1}(K_{j+1}(t)-K_j(t)),$$
上述估计表明级数
$$K_1(t)+\sum_{j=1}^{\infty}(K_{j+1}(t)-K_j(t))$$
绝对且一致收敛到连续函数 $K(t)$，它是 $K$ 的一个参数化。除连续性外，$K(t)$ 还满足如下 Lipschitz 正则性条件，与 Cantor–Lebesgue 函数的情形相似。

**定理 2.7**：函数 $K(t)$ 满足指数为 $\gamma=\log3/\log4$ 的 Lipschitz 条件，即对所有 $s,t\in[0,1]$，
$$|K(t)-K(s)|\leq M|t-s|^\gamma.$$

*证明*：我们已看到 $|K_{j+1}(t)-K_j(t)|\leq3^{-j}$。由于 $K_j$ 在 $4^{-j}$ 个时间单位内走过距离 $3^{-j}$，所以除了 $t=\ell/4^j$ 这些点外，
$$|K'_j(t)|\leq\left(\frac43\right)^j.$$
因此
$$|K_j(t)-K_j(s)|\leq\left(\frac43\right)^j|t-s|.$$
而且 $K(t)=K_1(t)+\sum_{j=1}^{\infty}(K_{j+1}(t)-K_j(t))$。现在我们处于与证明 Cantor–Lebesgue 函数满足指数 $\log2/\log3$ 的 Lipschitz 条件时完全相同的情形。下面的引理将这一论证推广。

**引理 2.8**：设 $\{f_j\}$ 是 $[0,1]$ 上的连续函数列，满足
$$|f_j(t)-f_j(s)|\leq A^j|t-s|\quad\text{对某个 }A>1,$$
且
$$|f_j(t)-f_{j+1}(t)|\leq B^{-j}\quad\text{对某个 }B>1.$$
则极限 $f(t)=\lim_{j\to\infty}f_j(t)$ 存在，并且满足
$$|f(t)-f(s)|\leq M|t-s|^\gamma,\qquad\gamma=\frac{\log B}{\log(AB)}.$$

*证明*：连续极限函数由一致收敛级数
$$f(t)=f_1(t)+\sum_{k=1}^{\infty}(f_{k+1}(t)-f_k(t))$$
给出，因此
$$|f(t)-f_j(t)|\leq\sum_{k=j}^{\infty}|f_{k+1}(t)-f_k(t)|\leq\sum_{k=j}^{\infty}B^{-k}\leq cB^{-j}.$$
由三角不等式、刚得出的不等式及引理假设中的不等式，
$$|f(t)-f(s)|\leq|f_j(t)-f_j(s)|+|(f-f_j)(t)|+|(f-f_j)(s)|\leq c\bigl(A^j|t-s|+B^{-j}\bigr).$$
固定 $t\ne s$ 后，选取 $j$ 使 $A^j|t-s|+B^{-j}$ 尽可能小。这可通过使 $A^j|t-s|$ 与 $B^{-j}$ 可比较来实现。更精确地，选取 $j$ 使
$$ (AB)^j|t-s|\leq1\leq(AB)^{j+1}|t-s|.$$
由于 $|t-s|\leq1$ 且 $AB>1$，这样的 $j$ 必存在。第一个不等式给出 $A^j|t-s|\leq B^{-j}$；将第二个不等式两边取 $\gamma$ 次幂，并利用 $(AB)^\gamma=B$，得到 $1\leq B^j|t-s|^\gamma$。因此 $B^{-j}\leq|t-s|^\gamma$，从而
$$|f(t)-f(s)|\leq c\bigl(A^j|t-s|+B^{-j}\bigr)\leq M|t-s|^\gamma,$$
这正是所需结论。$\square$

在引理 2.8 中取 $f_j=K_j$、$A=4/3$、$B=3$，便得到定理 2.7 中的 Hölder 估计，定理得证。$\square$

特别地，由该结果与引理 2.2 可得
$$\dim K\leq\frac1\gamma=\frac{\log4}{\log3}.$$
要证明 $m_\gamma(K)>0$，从而得到 $\dim K=\log4/\log3$，需要使用与 Sierpinski 三角形证明类似的论证。事实上，这一论证可推广到一大类具有自相似性质的集合。因此接下来转向这一一般理论。

关于 von Koch 曲线还可补充几点事实。更多细节见下文练习 13、14、15。

1. 曲线 $K$ 属于一族以类似方式构造的曲线。对每个 $1/4<\ell<1/2$，在第一阶段取曲线 $K_1^\ell(t)$，它由四条长度为 $\ell$ 的线段组成；第一条和最后一条在线 $x$ 轴上，第二条和第三条构成一个等腰三角形的两腰，其底边位于 $x$ 轴上。（见图 4。）$\ell=1/3$ 时就得到前面定义的 von Koch 曲线。仿照 $\ell=1/3$ 的情形继续构造，可得曲线 $K_\ell$，并且
$$\dim(K_\ell)=\frac{\log4}{\log(1/\ell)}.$$

![曲线 $K_1^\ell(t)$](images/第七章-图4-Kℓ第一阶段.png)

图 4：曲线 $K_1^\ell(t)$。

因此，对每个 $1<\alpha<2$，都有一条这种维数为 $\alpha$ 的曲线。注意，当 $\ell\to1/4$ 时，极限曲线是维数为 $1$ 的直线段；当 $\ell\to1/2$ 时，极限可看作一条“填满空间”的曲线。

2. 对 $1/4<\ell\leq1/2$，曲线 $t\mapsto K_\ell(t)$ 都处处不可微。此外，可以证明，当 $1/4\leq\ell<1/2$ 时，每条曲线都是简单曲线。
