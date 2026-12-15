---
title: Real Analysis 第七章 2 Hausdorff 维数与 Cantor 集、曲线
date: 2026-10-20T21:48:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 44
---

# 7 Hausdorff 测度与分形

### 2 Hausdorff 维数

由性质 8 可知，对 $\mathbb R^d$ 的每个 Borel 子集 $E$，存在唯一的 $\alpha$，使
$$m_\beta(E)=\begin{cases}\infty,&\beta<\alpha,\\0,&\alpha<\beta.\end{cases}$$
换言之，
$$\alpha=\sup\{\beta:m_\beta(E)=\infty\}=\inf\{\beta:m_\beta(E)=0\}.$$
称 $E$ 的 Hausdorff 维数为 $\alpha$，也简称 $E$ 的维数为 $\alpha$，记作 $\alpha=\dim E$。在临界值 $\alpha$ 处，一般只能断言 $0\leq m_\alpha(E)\leq\infty$。若 $E$ 有界且上述不等式为严格不等式，即 $0<m_\alpha(E)<\infty$，则称 $E$ 具有严格 Hausdorff 维数 $\alpha$。分数维数的集合通常称为分形。

一般而言，计算集合的 Hausdorff 测度很困难。不过有些情况下，可以给出该测度的上下界，进而确定相关集合的维数。以下例子说明这些新概念。

### 2.1 例子：Cantor 集与可求长曲线

**Cantor 集**

第一个引人注目的例子是 Cantor 集 $C$。它在第一章中通过不断从 $[0,1]$ 删除中间三分之一开区间而构造。

**定理 2.1**：Cantor 集 $C$ 具有严格 Hausdorff 维数 $\alpha=\log2/\log3$。

由构造及定义可得 $m_\alpha(C)\leq1$。回忆第一章，$C=\bigcap_kC_k$，其中每个 $C_k$ 是 $2^k$ 个长度为 $3^{-k}$ 的区间的有限并。给定 $\delta>0$，先选取充分大的 $K$，使 $3^{-K}<\delta$。由于 $C_K$ 覆盖 $C$，且由 $2^K$ 个直径为 $3^{-K}<\delta$ 的区间组成，
$$H_\alpha^\delta(C)\leq2^K(3^{-K})^\alpha.$$
而 $\alpha$ 满足 $3^\alpha=2$，所以 $2^K(3^{-K})^\alpha=1$，从而 $m_\alpha(C)\leq1$。

反向不等式，即证明 $m_\alpha(C)>0$，还需要一个额外想法。这里利用将 $C$ 满射到 $[0,1]$ 上的 Cantor–Lebesgue 函数。我们要用到的关键事实是，该函数满足一个反映 Cantor 集维数的精确连续性条件。

若定义在 $\mathbb R^d$ 子集 $E$ 上的函数 $f$ 满足存在 $M>0$，使得对所有 $x,y\in E$，
$$|f(x)-f(y)|\leq M|x-y|,$$
则称 $f$ 在 $E$ 上满足 Lipschitz 条件。更一般地，若
$$|f(x)-f(y)|\leq M|x-y|^\gamma,\qquad x,y\in E,$$
则称 $f$ 满足指数为 $\gamma$ 的 Lipschitz 条件，或称 $f$ 是 $\gamma$ 阶 Hölder 连续函数。只有 $0<\gamma\leq1$ 的情形值得讨论。（见练习 3。）

**引理 2.2**：设定义在紧集 $E$ 上的函数 $f$ 满足指数为 $\gamma$ 的 Lipschitz 条件。则：

(i) 若 $\beta=\alpha/\gamma$，则 $m_\beta(f(E))\leq M^\beta m_\alpha(E)$。

(ii) $\dim f(E)\leq\frac1\gamma\dim E$。

*证明*：设 $\{F_k\}$ 是覆盖 $E$ 的一个可数集合族。则 $\{f(E\cap F_k)\}$ 覆盖 $f(E)$，并且 $f(E\cap F_k)$ 的直径不超过 $M(\operatorname{diam}F_k)^\gamma$。因此
$$\sum_k\bigl(\operatorname{diam}f(E\cap F_k)\bigr)^{\alpha/\gamma}\leq M^{\alpha/\gamma}\sum_k(\operatorname{diam}F_k)^\alpha,$$
从而得到 (i)。结论 (ii) 立即由 (i) 推出。$\square$

**引理 2.3**：定义在 $C$ 上的 Cantor–Lebesgue 函数 $F$ 满足指数为 $\gamma=\log2/\log3$ 的 Lipschitz 条件。

*证明*：$F$ 是第三章第 3.1 节中构造的分段线性函数列 $\{F_n\}$ 的极限。$F_n$ 在每个长度为 $3^{-n}$ 的区间上的增量至多为 $2^{-n}$。因此其斜率恒不超过 $(3/2)^n$，从而
$$|F_n(x)-F_n(y)|\leq\left(\frac32\right)^n|x-y|.$$
此外，逼近列还满足 $|F(x)-F_n(x)|\leq2^{-n}$。将这两个估计与三角不等式结合，得到
$$|F(x)-F(y)|\leq|F_n(x)-F_n(y)|+|F(x)-F_n(x)|+|F(y)-F_n(y)|\leq\left(\frac32\right)^n|x-y|+\frac2{2^n}.$$
固定 $x,y$ 后，选择 $n$ 使右侧两项同阶，从而使右侧尽可能小。具体地，取 $n$ 使 $3^n|x-y|$ 介于 $1$ 与 $3$ 之间。于是
$$|F(x)-F(y)|\leq c2^{-n}=c(3^{-n})^\gamma\leq M|x-y|^\gamma,$$
因为 $3^\gamma=2$，且 $3^{-n}\leq|x-y|$。这个论证会在下文引理 2.8 中重复。

在引理 2.2 中取 $E=C$、$f=F$，并令 $\alpha=\gamma=\log2/\log3$，由两个引理得到
$$m_1([0,1])\leq M^1m_\alpha(C).$$
因此 $m_\alpha(C)>0$，并且 $\dim C=\log2/\log3$。

此例的证明具有典型性：通常比起证明 $0<m_\alpha(C)$，证明 $m_\alpha(C)<\infty$ 更容易。此外，再稍作努力还可以证明 $C$ 的 $\log2/\log3$ 维 Hausdorff 测度恰为 $1$。（见练习 7。）

**可求长曲线**

维数作用的另一个例子来自对 $\mathbb R^d$ 中连续曲线的研究。回忆，若连续曲线 $\gamma:[a,b]\to\mathbb R^d$ 满足只要 $t_1\ne t_2$ 就有 $\gamma(t_1)\ne\gamma(t_2)$，则称其为简单曲线；若映射 $t\mapsto z(t)$ 在去掉有限多个点后的参数集上是单射，则称其为准简单曲线。（原文此处写 $z(t)$，而曲线始终记作 $\gamma(t)$。）

**定理 2.4**：设曲线 $\gamma$ 连续且准简单。则 $\gamma$ 可求长，当且仅当 $\Gamma=\{\gamma(t):a\leq t\leq b\}$ 具有严格 Hausdorff 维数 $1$。此外，此时曲线长度恰为它的一维 Hausdorff 测度 $m_1(\Gamma)$。

*证明*：首先假设 $\Gamma$ 是长度为 $L$ 的可求长曲线，并考虑它的弧长参数化 $\widetilde\gamma$，使得 $\Gamma=\{\widetilde\gamma(t):0\leq t\leq L\}$。该参数化满足 Lipschitz 条件
$$|\widetilde\gamma(t_1)-\widetilde\gamma(t_2)|\leq|t_1-t_2|.$$
这是因为 $|t_1-t_2|$ 是曲线在 $t_1,t_2$ 之间那一段的长度，大于 $\widetilde\gamma(t_1)$ 与 $\widetilde\gamma(t_2)$ 之间的距离。由于 $\widetilde\gamma$ 满足引理 2.2 中 $\gamma=1$、$M=1$ 的条件，得到 $m_1(\Gamma)\leq L$。

为证反向不等式，取 $[a,b]$ 的分割 $a=t_0<t_1<\cdots<t_N=b$，并令
$$\Gamma_j=\{\gamma(t):t_j\leq t\leq t_{j+1}\},$$
于是 $\Gamma=\bigcup_{j=0}^{N-1}\Gamma_j$。由 Hausdorff 测度性质 4 和 $\Gamma$ 准简单这一事实，
$$m_1(\Gamma)=\sum_{j=0}^{N-1}m_1(\Gamma_j).$$
事实上，去掉有限多个点后，并 $\bigcup_j\Gamma_j$ 就变成互不相交的并，而被去掉的点显然具有零 $m_1$ 测度。接下来断言 $m_1(\Gamma_j)\geq\ell_j$，其中 $\ell_j$ 是 $\gamma(t_j)$ 与 $\gamma(t_{j+1})$ 之间的距离，即 $\ell_j=|\gamma(t_{j+1})-\gamma(t_j)|$。为此，回忆 Hausdorff 测度在旋转下不变，并引入新的正交坐标 $x,y$，使线段 $[\gamma(t_j),\gamma(t_{j+1})]$ 成为 $x$ 轴上的线段 $[0,\ell_j]$。投影 $\pi(x,y)=x$ 满足 Lipschitz 条件
$$|\pi(P)-\pi(Q)|\leq|P-Q|,$$
而 $x$ 轴上的线段 $[0,\ell_j]$ 显然包含于 $\pi(\Gamma_j)$。因此由引理 2.2 得 $\ell_j\leq m_1(\Gamma_j)$，从而 $m_1(\Gamma)\geq\sum_j\ell_j$。按定义，$\Gamma$ 的长度 $L$ 是对 $[a,b]$ 所有分割所得的 $\sum_j\ell_j$ 的上确界，所以 $m_1(\Gamma)\geq L$，所求不等式成立。

反过来，若 $\Gamma$ 具有严格 Hausdorff 维数 $1$，则 $m_1(\Gamma)<\infty$，由上述论证可知 $\Gamma$ 可求长。$\square$

读者或许会注意到，这种对可求长性的刻画与第三章中较早给出的、用 Minkowski 容度描述的刻画相似。为此指出，有时人们会用另一种维数概念代替 Hausdorff 维数。对紧集 $E$，该维数由当 $\delta\to0$ 时集合 $E^\delta=\{x\in\mathbb R^d:d(x,E)<\delta\}$ 的大小给出。注意，若 $E$ 是 $\mathbb R^d$ 中的 $k$ 维立方体，则当 $\delta\to0$ 时，$m(E^\delta)\leq c\delta^{d-k}$，其中 $m$ 是 $\mathbb R^d$ 上的 Lebesgue 测度。由此定义 $E$ 的 Minkowski 维数为
$$\inf\{\beta:m(E^\delta)=O(\delta^{d-\beta})\text{ 当 }\delta\to0\}.$$
可以证明，集合的 Hausdorff 维数不超过 Minkowski 维数，但一般不相等。更多细节见练习 17、18。
