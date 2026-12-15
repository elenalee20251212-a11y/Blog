---
title: Real Analysis 第六章 1.2 度量外测度与 1.3 扩张定理
date: 2026-10-20T17:16:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 32
---

# 6 抽象测度与积分理论

### 1.2 度量外测度

若底集 $X$ 带有“距离函数”或“度量”，则有一类在实践中很有用的特殊外测度。这类外测度的重要性在于，它们会在 $X$ 的开集生成的自然 $\sigma$-代数上诱导出测度。

度量空间是配备函数 $d:X\times X\to[0,\infty)$ 的集合 $X$，且该函数满足：

(i) $d(x,y)=0$ 当且仅当 $x=y$。

(ii) 对所有 $x,y\in X$，$d(x,y)=d(y,x)$。

(iii) 对所有 $x,y,z\in X$，$d(x,z)\le d(x,y)+d(y,z)$。

最后一条性质称为三角不等式。满足上述全部条件的函数 $d$ 称为 $X$ 上的度量。例如，取 $\mathbb R^d$ 上的 $d(x,y)=|x-y|$ 就得到度量空间。另一个例子是紧集 $K$ 上的连续函数空间，取 $d(f,g)=\sup_{x\in K}|f(x)-g(x)|$。

度量空间 $(X,d)$ 自然带有一族开球，其中
$$B_r(x)=\{y\in X:d(x,y)<r\}$$
表示以 $x$ 为中心、半径为 $r$ 的开球。若集合 $O\subset X$ 中每个点 $x$ 都有某个 $r>0$ 使得 $B_r(x)\subset O$，则称 $O$ 为开集。若补集为开集，则称该集合为闭集。容易验证，任意多个开集的并为开集，而任意多个闭集的交为闭集。

与第一章第 3 节一样，在度量空间 $X$ 上定义 Borel $\sigma$-代数 $\mathcal B_X$ 为包含 $X$ 中所有开集的最小 $\sigma$-代数。换言之，$\mathcal B_X$ 是所有包含开集的 $\sigma$-代数的交。$\mathcal B_X$ 中的元素称为 Borel 集。

现在关注具有如下特殊性质的 $X$ 上外测度：它们在“分离良好”的集合上可加。我们将证明，这一性质保证外测度在 Borel $\sigma$-代数上定义出测度。为此要证明每个 Borel 集都是 Carathéodory 可测的。

对度量空间 $(X,d)$ 中的集合 $A,B$，定义它们之间的距离为
$$d(A,B)=\inf\{d(x,y):x\in A,\ y\in B\}.$$
若 $X$ 上的外测度 $\mu^*$ 满足
$$\mu^*(A\cup B)=\mu^*(A)+\mu^*(B)\quad\text{只要 }d(A,B)>0,$$
则称 $\mu^*$ 为度量外测度。这一性质在 Lebesgue 外测度的情形中起过关键作用。

**定理 1.2**：若 $\mu^*$ 是度量空间 $X$ 上的度量外测度，则 $X$ 中的 Borel 集均可测。因此，$\mu^*$ 限制在 $\mathcal B_X$ 上是一个测度。

*证明*：根据 $\mathcal B_X$ 的定义，只需证明 $X$ 中的闭集是 Carathéodory 可测的。设 $F$ 是闭集，$A\subset X$ 且 $\mu^*(A)<\infty$。对每个正整数 $n$，令
$$A_n=\{x\in F^c\cap A:d(x,F)\ge1/n\}.$$
则 $A_n\subset A_{n+1}$，并且因为 $F$ 闭，有 $F^c\cap A=\bigcup_{n=1}^{\infty}A_n$。此外，$F\cap A$ 与 $A_n$ 之间的距离至少为 $1/n$，故由度量外测度的性质，
$$
\tag{2}
\mu^*(A)\ge\mu^*((F\cap A)\cup A_n)=\mu^*(F\cap A)+\mu^*(A_n).
$$

接下来证明
$$
\tag{3}
\lim_{n\to\infty}\mu^*(A_n)=\mu^*(F^c\cap A).
$$
为此，令 $B_n=A_{n+1}\cap A_n^c$。注意
$$d(B_{n+1},A_n)\ge\frac1{n(n+1)}.$$
事实上，若 $x\in B_{n+1}$ 且 $d(x,y)<1/[n(n+1)]$，由三角不等式可知 $d(y,F)<1/n$，故 $y\notin A_n$。因此
$$\mu^*(A_{2k+1})\ge\mu^*(B_{2k}\cup A_{2k-1})=\mu^*(B_{2k})+\mu^*(A_{2k-1}),$$
从而
$$\mu^*(A_{2k+1})\ge\sum_{j=1}^k\mu^*(B_{2j}).$$
类似论证也给出
$$\mu^*(A_{2k})\ge\sum_{j=1}^k\mu^*(B_{2j-1}).$$
因为 $\mu^*(A)<\infty$，级数 $\sum_j\mu^*(B_{2j})$ 与 $\sum_j\mu^*(B_{2j-1})$ 都收敛。最后注意
$$\mu^*(A_n)\le\mu^*(F^c\cap A)\le\mu^*(A_n)+\sum_{j=n+1}^{\infty}\mu^*(B_j),$$
故 (3) 成立。令 $n\to\infty$，在不等式 (2) 中取极限，得
$$\mu^*(A)\ge\mu^*(F\cap A)+\mu^*(F^c\cap A),$$
所以 $F$ 可测，定理得证。$\square$

在度量空间 $X$ 的 Borel 集上定义的测度称为 Borel 测度。对所有有限半径的球都赋予有限测度的 Borel 测度还满足一个有用的正则性性质。许多（但并非所有）实际情形都满足对每个球 $B$ 有 $\mu(B)<\infty$ 的要求。^{1} 满足时有以下命题。

**命题 1.3**：设 Borel 测度 $\mu$ 在 $X$ 中每个有限半径的球上都有限。那么对任意 Borel 集 $E$ 与任意 $\epsilon>0$，存在开集 $O$ 和闭集 $F$，使得 $E\subset O$、$\mu(O\setminus E)<\epsilon$，且 $F\subset E$、$\mu(E\setminus F)<\epsilon$。

*证明*：先作一个准备观察。设 $F^*=\bigcup_{k=1}^{\infty}F_k$，其中 $F_k$ 为闭集。那么对任意 $\epsilon>0$，存在闭集 $F\subset F^*$，使得 $\mu(F^*\setminus F)<\epsilon$。证明时不妨设 $\{F_k\}$ 递增。固定点 $x_0\in X$，令 $B_n=\{x:d(x,x_0)<n\}$，并令 $B_0=\varnothing$。（原文将半径零球写作 $\{\varnothing\}$；按半径零开球的定义，应为 $\varnothing$。）由于 $\bigcup_{n=1}^{\infty}B_n=X$，
$$F^*=\bigcup_{n=1}^{\infty}\left(F^*\cap(\overline B_n\setminus B_{n-1})\right).$$
对每个 $n$，$F^*\cap(\overline B_n\setminus B_{n-1})$ 是递增闭集列 $F_k\cap(\overline B_n\setminus B_{n-1})$ 的极限。回忆 $\overline B_n$ 的测度有限，故可找到 $N=N(n)$，使
$$\mu\left((F^*\setminus F_{N(n)})\cap(\overline B_n\setminus B_{n-1})\right)<\frac\epsilon{2^n}.$$
由于 $F_k$ 递增，必要时可增大各 $N(n)$，从而令 $N(n)$ 也递增，而不破坏这些估计。
令
$$F=\bigcup_{n=1}^{\infty}\left(F_{N(n)}\cap(\overline B_n\setminus B_{n-1})\right).$$
于是 $\mu(F^*\setminus F)<\sum_{n=1}^{\infty}\epsilon/2^n=\epsilon$。又可见 $F\cap\overline B_k$ 是有限个闭集的并，因此为闭集。由于若对每个 $k$，$F\cap\overline B_k$ 都闭，则 $F$ 本身闭（这一点容易验证），故准备观察得证。

有了这一观察，令 $\mathcal C$ 为满足命题结论的所有集合所成的类。首先，若 $E\in\mathcal C$，则其补集也属于 $\mathcal C$。

现在设 $E=\bigcup_{k=1}^{\infty}E_k$，其中每个 $E_k\in\mathcal C$。存在包含 $E_k$ 的开集 $O_k$，使 $\mu(O_k\setminus E_k)<\epsilon/2^k$。若 $O=\bigcup_{k=1}^{\infty}O_k$，则 $O\setminus E\subset\bigcup_{k=1}^{\infty}(O_k\setminus E_k)$，从而
$$\mu(O\setminus E)\le\sum_{k=1}^{\infty}\epsilon/2^k=\epsilon.$$

另一方面，存在闭集 $F_k\subset E_k$，使 $\mu(E_k\setminus F_k)<\epsilon/2^k$。令 $F^*=\bigcup_{k=1}^{\infty}F_k$，如上可知 $\mu(E\setminus F^*)<\epsilon$。但 $F^*$ 不一定闭，因此可用准备观察找到闭集 $F\subset F^*$，使 $\mu(F^*\setminus F)<\epsilon$。于是 $\mu(E\setminus F)<2\epsilon$。由于 $\epsilon$ 任意，这证明 $\bigcup_{k=1}^{\infty}E_k\in\mathcal C$。

最后注意，每个开集 $O$ 都属于 $\mathcal C$。关于由开集从外包含的性质显然成立。为找闭集 $F\subset O$ 使 $\mu(O\setminus F)<\epsilon$，令
$$F_k=\{x\in\overline B_k:d(x,O^c)\ge1/k\}.$$
显然每个 $F_k$ 都是闭集，且 $O=\bigcup_{k=1}^{\infty}F_k$。于是再次应用准备观察，即可得到所需的闭集 $F$。因此 $\mathcal C$ 是包含所有开集的 $\sigma$-代数，进而包含所有 Borel 集，命题得证。$\square$

### 1.3 扩张定理

如上所见，给定外测度后便可在 $X$ 上构造一类可测集。然而，外测度的定义通常依赖于一种更原始的测度概念，它定义在较简单的集合类上；前测度正是承担这一作用的概念。我们将证明，任何前测度都可以扩张为 $X$ 上的测度。先给出若干定义。

设 $X$ 是集合。$X$ 上的代数是 $X$ 的子集所成的非空集合族，并且对取补、有限并及有限交封闭。设 $\mathcal A$ 是 $X$ 上的代数。定义在 $\mathcal A$ 上的前测度是函数 $\mu_0:\mathcal A\to[0,\infty]$，满足：

(i) $\mu_0(\varnothing)=0$。

(ii) 若 $E_1,E_2,\ldots$ 是 $\mathcal A$ 中可数个两两不交的集合，且 $\bigcup_{k=1}^{\infty}E_k\in\mathcal A$，则
$$\mu_0\left(\bigcup_{k=1}^{\infty}E_k\right)=\sum_{k=1}^{\infty}\mu_0(E_k).$$

特别地，$\mu_0$ 在 $\mathcal A$ 上有限可加。前测度以自然方式导出外测度。

**引理 1.4**：设 $\mu_0$ 是代数 $\mathcal A$ 上的前测度，对 $X$ 的任意子集 $E$ 定义
$$\mu^*(E)=\inf\left\{\sum_{j=1}^{\infty}\mu_0(E_j):E\subset\bigcup_{j=1}^{\infty}E_j,\ E_j\in\mathcal A\text{ 对所有 }j\right\}.$$
则 $\mu^*$ 是 $X$ 上的外测度，并且满足：

(i) 对所有 $E\in\mathcal A$，$\mu^*(E)=\mu_0(E)$。

(ii) $\mathcal A$ 中所有集合按 (1) 的意义均可测。

*证明*：证明 $\mu^*$ 是外测度并不困难。为说明 $\mu^*$ 在 $\mathcal A$ 上的限制与 $\mu_0$ 一致，设 $E\in\mathcal A$。显然 $\mu^*(E)\le\mu_0(E)$，因为 $E$ 自身就是它的覆盖。为证明反向不等式，设 $E\subset\bigcup_{j=1}^{\infty}E_j$，其中对所有 $j$ 都有 $E_j\in\mathcal A$。令
$$E'_k=E\cap\left(E_k\setminus\bigcup_{j=1}^{k-1}E_j\right),$$
则 $E'_k$ 是 $\mathcal A$ 中两两不交的集合，$E'_k\subset E_k$，且 $E=\bigcup_{k=1}^{\infty}E'_k$。由前测度定义 (ii)，
$$\mu_0(E)=\sum_{k=1}^{\infty}\mu_0(E'_k)\le\sum_{k=1}^{\infty}\mu_0(E_k).$$
因此 $\mu_0(E)\le\mu^*(E)$，所需结论成立。

最后证明 $\mathcal A$ 中的集合对 $\mu^*$ 可测。任取 $A\subset X$、$E\in\mathcal A$ 及 $\epsilon>0$。由定义，存在 $\mathcal A$ 中可数个集合 $E_1,E_2,\ldots$，满足 $A\subset\bigcup_{j=1}^{\infty}E_j$ 且
$$\sum_{j=1}^{\infty}\mu_0(E_j)\le\mu^*(A)+\epsilon.$$
由于 $\mu_0$ 是前测度，因而在 $\mathcal A$ 上有限可加，所以
$$\begin{aligned}\sum_{j=1}^{\infty}\mu_0(E_j)&=\sum_{j=1}^{\infty}\mu_0(E\cap E_j)+\sum_{j=1}^{\infty}\mu_0(E^c\cap E_j)\\&\ge\mu^*(E\cap A)+\mu^*(E^c\cap A).\end{aligned}$$
由于 $\epsilon$ 任意，得 $\mu^*(A)\ge\mu^*(E\cap A)+\mu^*(E^c\cap A)$，引理得证。$\square$

由代数 $\mathcal A$ 生成的 $\sigma$-代数，按定义是包含 $\mathcal A$ 的最小 $\sigma$-代数。以上引理提供了将 $\mu_0$ 从 $\mathcal A$ 扩张为该 $\sigma$-代数上测度所需的步骤。

**定理 1.5**：设 $\mathcal A$ 是 $X$ 上的集合代数，$\mu_0$ 是 $\mathcal A$ 上的前测度，$\mathcal M$ 是由 $\mathcal A$ 生成的 $\sigma$-代数。则存在 $\mathcal M$ 上的测度 $\mu$，使其扩张 $\mu_0$。

下面将说明，在 $\mu$ 为 $\sigma$-有限的假设下，这一扩张唯一。

*证明*：由 $\mu_0$ 诱导的外测度 $\mu^*$ 在 Carathéodory 可测集的 $\sigma$-代数上定义了一个测度。由引理 1.4，$\mu^*$ 在 $\mathcal M$ 上也是扩张 $\mu_0$ 的测度。（注意，一般而言，$\mathcal M$ 并不像所有满足 (1) 的可测集那样大。）

为证明当扩张 $\mu$ 为 $\sigma$-有限时唯一，设 $\nu$ 是 $\mathcal M$ 上另一个与 $\mathcal A$ 上的 $\mu_0$ 一致的测度，并设 $F\in\mathcal M$ 且 $\mu(F)<\infty$。断言 $\mu(F)=\nu(F)$。若 $F\subset\bigcup_jE_j$，其中 $E_j\in\mathcal A$，则
$$\nu(F)\le\sum_{j=1}^{\infty}\nu(E_j)=\sum_{j=1}^{\infty}\mu_0(E_j),$$
故 $\nu(F)\le\mu(F)$。为证反向不等式，令 $E=\bigcup_jE_j$。由于 $\nu,\mu$ 都是测度且在 $\mathcal A$ 上一致，
$$\nu(E)=\lim_{n\to\infty}\nu\left(\bigcup_{j=1}^nE_j\right)=\lim_{n\to\infty}\mu\left(\bigcup_{j=1}^nE_j\right)=\mu(E).$$
若选取 $E_j$ 使 $\mu(E)\le\mu(F)+\epsilon$，由于 $\mu(F)<\infty$，便有 $\mu(E\setminus F)\le\epsilon$，从而
$$\begin{aligned}\mu(F)&\le\mu(E)=\nu(E)=\nu(F)+\nu(E\setminus F)\le\nu(F)+\mu(E\setminus F)\\&\le\nu(F)+\epsilon.\end{aligned}$$
原文此处最后一项印作 $\mu(F)+\epsilon$，应为 $\nu(F)+\epsilon$。
因为 $\epsilon$ 任意，所以 $\mu(F)\le\nu(F)$，所需结论成立。

最后用这一结论证明，若 $\mu$ 是 $\sigma$-有限的，则 $\mu=\nu$。事实上，可以将 $X$ 写成 $\mathcal A$ 中有限测度、两两不交的集合 $E_j$ 的并。于是对任意 $F\in\mathcal M$，
$$\mu(F)=\sum_j\mu(F\cap E_j)=\sum_j\nu(F\cap E_j)=\nu(F),$$
唯一性得证。$\square$

以后还要用到一个关于代数 $\mathcal A$ 上前测度 $\mu_0$ 及其所导出测度 $\mu^*$ 的观察，它隐含在上述论证中。证明细节留给读者。令 $\mathcal A_\sigma$ 为 $\mathcal A$ 中集合的可数并所成的集合族，令 $\mathcal A_{\sigma\delta}$ 为 $\mathcal A_\sigma$ 中集合的可数交所成的集合族。

**命题 1.6**：对任意集合 $E$ 及任意 $\epsilon>0$，存在 $E_1\in\mathcal A_\sigma$、$E_2\in\mathcal A_{\sigma\delta}$，使得 $E\subset E_1$、$E\subset E_2$，并且 $\mu^*(E_1)\le\mu^*(E)+\epsilon$、$\mu^*(E_2)=\mu^*(E)$。


脚注 1：对下一章讨论的 Hausdorff 测度，这一限制并非总是成立。
