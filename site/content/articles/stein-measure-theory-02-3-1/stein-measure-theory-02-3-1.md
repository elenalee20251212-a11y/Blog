---
title: Real Analysis 第二章 3 Fubini 定理：陈述与证明
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 8
---

# 2 积分理论

## 3 Fubini 定理

初等微积分中，常通过反复计算一维积分来求多元连续函数的积分。现在从 $\mathbb{R}^d$ 上 Lebesgue 积分的一般观点考察这一重要分析工具，并研究其中出现的一些问题。

一般地，可将 $\mathbb{R}^d$ 写成乘积$$\mathbb{R}^d=\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}\qquad\text{其中 }d=d_1+d_2,\quad d_1,d_2\ge1.$$于是 $\mathbb{R}^d$ 中一点写成 $(x,y)$，其中 $x\in\mathbb{R}^{d_1}$、$y\in\mathbb{R}^{d_2}$。在这种乘积分解下，固定一个变量所形成的**截面**概念便自然出现。若 $f$ 是 $\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$ 上的函数，则对给定的 $y\in\mathbb{R}^{d_2}$，相应的 $x$ 截面函数记作 $f^y$，定义为$$f^y(x)=f(x,y).$$类似地，对固定的 $x\in\mathbb{R}^{d_1}$，定义 $f_x(y)=f(x,y)$。对集合 $E\subset\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$，定义其截面为$$E^y=\{x\in\mathbb{R}^{d_1}:(x,y)\in E\}, \qquad E_x=\{y\in\mathbb{R}^{d_2}:(x,y)\in E\}.$$图 1 示意了集合 $E$ 的截面 $E^y$ 和 $E_x$。

![集合 E 的截面 E^y 与 E_x（分别固定 y 与 x）](images/第二章-图1.png)

图 1：集合 $E$ 的截面 $E^y$ 与 $E_x$（分别固定 $y$ 与 $x$）。

### 3.1 定理的陈述与证明

下面定理并非完全直接，这从表述时遇到的第一个困难就可看出：涉及相关函数和集合的可测性。事实上，即使假设 $f$ 在 $\mathbb{R}^d$ 上可测，也未必对每个 $y$ 都有截面 $f^y$ 在 $\mathbb{R}^{d_1}$ 上可测；对于可测集也未必成立，即 $E^y$ 不一定对每个 $y$ 都可测。在 $\mathbb{R}^2$ 中，将一个一维不可测集放在 $x$ 轴上，就得到一个简单例子：这样得到的平面集合 $E$ 测度为零，但当 $y=0$ 时 $E^y$ 不可测。所幸，几乎所有截面仍然可测。

主定理如下。回忆按定义所有可积函数都是可测的。

**定理 3.1**：设 $f(x,y)$ 在 $\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$ 上可积。则对几乎所有 $y\in\mathbb{R}^{d_2}$：

- (i) 截面 $f^y$ 在 $\mathbb{R}^{d_1}$ 上可积；
- (ii) 函数 $y\mapsto\int_{\mathbb{R}^{d_1}}f^y(x)\,dx$ 在 $\mathbb{R}^{d_2}$ 上可积。

此外：
- (iii) $$\int_{\mathbb{R}^{d_2}}\left(\int_{\mathbb{R}^{d_1}}f(x,y)\,dx\right)dy =\int_{\mathbb{R}^d}f.$$定理关于 $x,y$ 对称，因而也可断定，对几乎所有 $x$，截面 $f_x$ 在 $\mathbb{R}^{d_2}$ 上可积，函数 $x\mapsto\int_{\mathbb{R}^{d_2}}f_x(y)\,dy$ 可积，并且$$\int_{\mathbb{R}^{d_1}}\left(\int_{\mathbb{R}^{d_2}}f(x,y)\,dy\right)dx =\int_{\mathbb{R}^d}f.$$特别地，Fubini 定理说明 $\mathbb{R}^d$ 上的积分可通过迭代低维积分计算，而且可按任意顺序进行：$$\int_{\mathbb{R}^{d_2}}\left(\int_{\mathbb{R}^{d_1}}f(x,y)\,dx\right)dy =\int_{\mathbb{R}^{d_1}}\left(\int_{\mathbb{R}^{d_2}}f(x,y)\,dy\right)dx =\int_{\mathbb{R}^d}f.$$

先注意，可假设 $f$ 为实值函数，因为对复值函数分别应用定理于其实部和虚部即可。下面的 Fubini 定理证明分为六步。令 $\mathcal F$ 表示 $\mathbb{R}^d$ 上满足定理全部三个结论的可积函数类，目标是证明 $L^1(\mathbb{R}^d)\subset\mathcal F$。

我们先证明 $\mathcal F$ 对线性组合（第 1 步）和极限（第 2 步）封闭，然后构造属于 $\mathcal F$ 的函数族。任意可积函数都是简单函数的“极限”，而简单函数本身是有限测度集合特征函数的线性组合，因此目标很快归结为：对每个有限测度可测集 $E\subset\mathbb{R}^d$，证明 $\chi_E\in\mathcal F$。为此从矩形入手，逐步推广到 $G_\delta$ 型集合（第 3 步）和零测集（第 4 步）。最后再用极限论证得到所有可积函数都属于 $\mathcal F$，Fubini 定理即得证。

**第 1 步**：$\mathcal F$ 中函数的任意有限线性组合仍属于 $\mathcal F$。

事实上，设 $\{f_k\}_{k=1}^{N}\subset\mathcal F$。对每个 $k$，存在零测集 $A_k\subset\mathbb{R}^{d_2}$，使得只要 $y\notin A_k$，$f_k^y$ 就在 $\mathbb{R}^{d_1}$ 上可积。令 $A=\bigcup_{k=1}^{N}A_k$，则 $A$ 为零测集；在其补集上，任意有限线性组合所对应的 $y$ 截面可测且可积。由积分的线性性，可知这些函数的任意线性组合属于 $\mathcal F$。

**第 2 步**：设 $\{f_k\}$ 是 $\mathcal F$ 中一列可测函数，且 $f_k\nearrow f$ 或 $f_k\searrow f$，其中 $f$ 在 $\mathbb{R}^d$ 上可积。则 $f\in\mathcal F$。

必要时用 $-f_k$ 代替 $f_k$，可只考虑递增的情形。此外，可以用 $f_k-f_1$ 代替 $f_k$，从而假设 $f_k\ge0$。由单调收敛定理（推论 1.9），$$\lim_{k\to\infty}\int_{\mathbb{R}^d}f_k(x,y)\,dx\,dy =\int_{\mathbb{R}^d}f(x,y)\,dx\,dy.\quad (9)$$按假设，对每个 $k$，存在零测集 $A_k\subset\mathbb{R}^{d_2}$，使得当 $y\notin A_k$ 时 $f_k^y$ 在 $\mathbb{R}^{d_1}$ 上可积。令 $A=\bigcup_{k=1}^{\infty}A_k$，则 $m(A)=0$。若 $y\notin A$，所有 $f_k^y$ 都可积；再由单调收敛定理，$$g_k(y)=\int_{\mathbb{R}^{d_1}}f_k^y(x)\,dx \quad\text{递增到极限}\quad g(y)=\int_{\mathbb{R}^{d_1}}f^y(x)\,dx$$当 $k\to\infty$。按假设，每个 $g_k$ 都可积，因此再应用单调收敛定理，得到$$\int_{\mathbb{R}^{d_2}}g_k(y)\,dy\longrightarrow \int_{\mathbb{R}^{d_2}}g(y)\,dy \quad(k\to\infty).\quad (10)$$

由 $f_k\in\mathcal F$，$$\int_{\mathbb{R}^{d_2}}g_k(y)\,dy=\int_{\mathbb{R}^d}f_k(x,y)\,dx\,dy.$$结合此等式、式 (9) 和式 (10)，可得$$\int_{\mathbb{R}^{d_2}}g(y)\,dy=\int_{\mathbb{R}^d}f(x,y)\,dx\,dy.$$由于 $f$ 可积，右侧有限；这证明 $g$ 可积。因此 $g(y)<\infty$ 几乎处处，故对几乎所有 $y$，$f^y$ 都可积，并且$$\int_{\mathbb{R}^{d_2}}\left(\int_{\mathbb{R}^{d_1}}f(x,y)\,dx\right)dy =\int_{\mathbb{R}^d}f(x,y)\,dx\,dy.$$故 $f\in\mathcal F$，第 2 步得证。

**第 3 步**：若 $E$ 是有限测度的 $G_\delta$ 集，则其特征函数 $\chi_E$ 属于 $\mathcal F$。

分阶段逐步推广。

- (a) 先设 $E$ 是 $\mathbb{R}^d$ 中有界开正方体，并且 $E=Q_1\times Q_2$，其中 $Q_1,Q_2$ 分别是 $\mathbb{R}^{d_1}$ 和 $\mathbb{R}^{d_2}$ 中的开正方体。对每个 $y$，函数 $\chi_E(x,y)$ 关于 $x$ 可测且可积，并且$$g(y)=\int_{\mathbb{R}^{d_1}}\chi_E(x,y)\,dx= \begin{cases} |Q_1|,&y\in Q_2,\\ 0,&\text{其他情形}. \end{cases}$$因此 $g=|Q_1|\chi_{Q_2}$ 也可测且可积，并有$$\int_{\mathbb{R}^{d_2}}g(y)\,dy=|Q_1||Q_2|.$$又因 $\int_{\mathbb{R}^d}\chi_E(x,y)\,dx\,dy=|E|=|Q_1||Q_2|$，可知 $\chi_E\in\mathcal F$。
- (b) 现在设 $E$ 包含在某个闭正方体的边界中。由于正方体边界在 $\mathbb{R}^d$ 中测度为零，有 $\int_{\mathbb{R}^d}\chi_E(x,y)\,dx\,dy=0$。再考察各种可能情形，可知对几乎所有 $y$，截面 $E^y$ 在 $\mathbb{R}^{d_1}$ 中测度为零。因此，令 $g(y)=\int_{\mathbb{R}^{d_1}}\chi_E(x,y)\,dx$，则 $g(y)=0$ 几乎处处。于是 $\int_{\mathbb{R}^{d_2}}g(y)\,dy=0$，故 $\chi_E\in\mathcal F$。
- (c) 设 $E=\bigcup_{k=1}^{K}Q_k$ 是有限个闭正方体的并，且这些正方体的内部两两不交。记 $\widetilde Q_k$ 为 $Q_k$ 的内部。可将 $\chi_E$ 写成各 $\chi_{\widetilde Q_k}$ 与 $\chi_{A_k}$ 的线性组合，其中每个 $A_k$ 是 $Q_k$ 边界的子集。由前两种情形，所有 $\chi_{\widetilde Q_k}$ 和 $\chi_{A_k}$ 都属于 $\mathcal F$；第 1 步又保证 $\mathcal F$ 对有限线性组合封闭，因此 $\chi_E\in\mathcal F$。原书在“都属于 $\mathcal F$”处漏写了 $Q_k$ 上的波浪号，这里按前两种情形补为 $\widetilde Q_k$。
- (d) 再设 $E$ 是有限测度开集。由第一章定理 1.4，可将 $E$ 写成可数个几乎不交的闭正方体的并：$$E=\bigcup_{j=1}^{\infty}Q_j.$$令 $f_k=\sum_{j=1}^{k}\chi_{Q_j}$，则 $f_k$ 递增到 $f=\chi_E$；因 $m(E)<\infty$，$f$ 可积。因此由第 2 步，$f\in\mathcal F$。
- (e) 最后，若 $E$ 是有限测度的 $G_\delta$ 集，则 $\chi_E\in\mathcal F$。按定义，存在开集 $\widetilde{\mathcal O}_1,\widetilde{\mathcal O}_2,\ldots$，使得$$E=\bigcap_{k=1}^{\infty}\widetilde{\mathcal O}_k.$$由于 $E$ 测度有限，存在有限测度开集 $\widetilde{\mathcal O}_0$，使 $E\subset\widetilde{\mathcal O}_0$。令$$\mathcal O_k=\widetilde{\mathcal O}_0\cap\bigcap_{j=1}^{k}\widetilde{\mathcal O}_j,$$则得到递减的有限测度开集序列 $\mathcal O_1\supset \mathcal O_2\supset\cdots$，且$$E=\bigcap_{k=1}^{\infty}\mathcal O_k.$$于是函数 $f_k=\chi_{\mathcal O_k}$ 递减到 $f=\chi_E$。由 (d)，每个 $\chi_{\mathcal O_k}\in\mathcal F$；再由第 2 步，$\chi_E\in\mathcal F$。原书在 $\mathcal O_k$ 的定义中将前面选取的 $\widetilde{\mathcal O}_0$ 记作 $\mathcal O_0$，这里沿用其已定义的记号 $\widetilde{\mathcal O}_0$。

**第 4 步**：若 $m(E)=0$，则 $\chi_E\in\mathcal F$。

事实上，由于 $E$ 可测，可选取一个 $G_\delta$ 型集合 $G$，使得 $E\subset G$ 且 $m(G)=0$（第一章推论 3.5）。由上一步，$\chi_G\in\mathcal F$，所以$$\int_{\mathbb{R}^{d_2}}\left(\int_{\mathbb{R}^{d_1}}\chi_G(x,y)\,dx\right)dy =\int_{\mathbb{R}^d}\chi_G=0.$$因此$$\int_{\mathbb{R}^{d_1}}\chi_G(x,y)\,dx=0\qquad\text{对几乎所有 }y.$$故几乎所有截面 $G^y$ 测度为零。由于 $E^y\subset G^y$，几乎所有 $E^y$ 也测度为零，从而几乎处处有 $\int_{\mathbb{R}^{d_1}}\chi_E(x,y)\,dx=0$。于是$$\int_{\mathbb{R}^{d_2}}\left(\int_{\mathbb{R}^{d_1}}\chi_E(x,y)\,dx\right)dy =0=\int_{\mathbb{R}^d}\chi_E,$$因此 $\chi_E\in\mathcal F$。

**第 5 步**：若 $E\subset\mathbb{R}^d$ 是任意有限测度可测集，则 $\chi_E\in\mathcal F$。

回忆存在有限测度 $G_\delta$ 集 $G$，使 $E\subset G$ 且 $m(G-E)=0$。由于$$\chi_E=\chi_G-\chi_{G-E},$$而 $\mathcal F$ 对线性组合封闭，故 $\chi_E\in\mathcal F$。

**第 6 步**：最后证明若 $f$ 可积，则 $f\in\mathcal F$。

首先，$f=f^+-f^-$，其中 $f^+,f^-$ 都是非负可积函数；由第 1 步，可假设 $f\ge0$。由上一章定理 4.1，存在一列简单函数 $\{\varphi_k\}$，递增到 $f$。每个 $\varphi_k$ 都是有限测度集合特征函数的有限线性组合，由第 5 步和第 1 步可知 $\varphi_k\in\mathcal F$；于是由第 2 步，$f\in\mathcal F$。
