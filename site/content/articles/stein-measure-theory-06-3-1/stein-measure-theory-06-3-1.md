---
title: Real Analysis 第六章 3.1 乘积测度与一般 Fubini 定理
date: 2026-10-20T17:47:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 34
---

# 6 抽象测度与积分理论

### 3.1 乘积测度与一般 Fubini 定理

第一个例子讨论乘积测度的构造，并由此得到一般形式的定理：它将多重积分写成累次积分，推广第二章第 3 节中欧氏空间的情形。

设 $(X_1,\mathcal M_1,\mu_1)$ 与 $(X_2,\mathcal M_2,\mu_2)$ 是两个测度空间。我们要描述空间 $X=X_1\times X_2=\{(x_1,x_2):x_1\in X_1,\ x_2\in X_2\}$ 上的乘积测度 $\mu_1\times\mu_2$。假设这两个测度空间都完备且 $\sigma$-有限。

先考虑可测矩形，即 $X$ 中形如 $A\times B$ 的子集，其中 $A,B$ 是可测集，也就是 $A\in\mathcal M_1$、$B\in\mathcal M_2$。令 $\mathcal A$ 为 $X$ 中所有可表示为有限个互不相交可测矩形之并的集合所成的集合族。容易验证 $\mathcal A$ 是 $X$ 上的代数。（事实上，一个可测矩形的补集可写成三个互不相交的可测矩形之并；两个可测矩形的并可写成至多六个互不相交可测矩形之并。）以下简称可测矩形为“矩形”。

在矩形上定义 $\mu_0(A\times B)=\mu_1(A)\mu_2(B)$。以下事实说明 $\mu_0$ 有唯一延拓到代数 $\mathcal A$，并使它成为前测度：只要矩形 $A\times B$ 是可数个矩形 $\{A_j\times B_j\}$ 的互不相交并，即 $A\times B=\bigcup_{j=1}^{\infty}A_j\times B_j$，就有
$$
\tag{6}
\mu_0(A\times B)=\sum_{j=1}^{\infty}\mu_0(A_j\times B_j).
$$
为证此式，注意若 $x_1\in A$，则对每个 $x_2\in B$，点 $(x_1,x_2)$ 恰好属于某个 $A_j\times B_j$。因此，$B$ 是所有满足 $x_1\in A_j$ 的 $B_j$ 的互不相交并。由测度 $\mu_2$ 的可数可加性，
$$\chi_A(x_1)\mu_2(B)=\sum_{j=1}^{\infty}\chi_{A_j}(x_1)\mu_2(B_j).$$
对 $x_1$ 积分并应用单调收敛定理，得到 $\mu_1(A)\mu_2(B)=\sum_{j=1}^{\infty}\mu_1(A_j)\mu_2(B_j)$，即 (6)。因此 $\mu_0$ 是 $\mathcal A$ 上的前测度。由定理 1.5 可得一个定义在 $\mathcal A$ 所生成的 $\sigma$-代数 $\mathcal M$ 上的测度，记作 $\mu=\mu_1\times\mu_2$。这样就定义了乘积测度空间 $(X_1\times X_2,\mathcal M,\mu_1\times\mu_2)$。

给定 $E\in\mathcal M$，考虑截面
$$E_{x_1}=\{x_2\in X_2:(x_1,x_2)\in E\},\qquad E^{x_2}=\{x_1\in X_1:(x_1,x_2)\in E\}.$$
回忆，$\mathcal A_\sigma$ 表示 $\mathcal A$ 中集合的可数并所成的集合族，而 $\mathcal A_{\sigma\delta}$ 表示 $\mathcal A_\sigma$ 中集合的可数交所成的集合族。下面是一个关键事实。

**命题 3.1**：若 $E\in\mathcal A_{\sigma\delta}$，则对每个 $x_2$，$E^{x_2}$ 都是 $\mu_1$-可测的；此外，$\mu_1(E^{x_2})$ 是 $\mu_2$-可测函数，并且
$$
\tag{7}
\int_{X_2}\mu_1(E^{x_2})\,d\mu_2=(\mu_1\times\mu_2)(E).
$$
（原文对“每个 $x_2$”作如上断言；其证明在有限乘积测度的下降极限步骤，对零测切片只能直接保证几乎处处的收敛，故此处保留原命题表述并将这一点记入源文疑点。）

*证明*：首先注意，对可测矩形 $E$，以上全部结论立即成立。再设 $E\in\mathcal A_\sigma$。可将它分解为可数个两两不交矩形 $E_j$ 的并。（若 $E_j$ 原本不互不相交，只需将其替换为 $\bigcup_{k\le j}E_k\setminus\bigcup_{k\le j-1}E_k$。）于是对每个 $x_2$，有 $E^{x_2}=\bigcup_{j=1}^{\infty}E_j^{x_2}$，且 $\{E_j^{x_2}\}$ 两两不交。对每个矩形 $E_j$ 使用 (7)，再应用单调收敛定理，便得到结论对每个 $E\in\mathcal A_\sigma$ 成立。

再设 $E\in\mathcal A_{\sigma\delta}$ 且 $(\mu_1\times\mu_2)(E)<\infty$。于是存在集合列 $\{E_j\}$，使 $E_j\in\mathcal A_\sigma$、$E_{j+1}\subset E_j$，且 $E=\bigcap_{j=1}^{\infty}E_j$。令 $f_j(x_2)=\mu_1(E_j^{x_2})$，$f(x_2)=\mu_1(E^{x_2})$。由于 $E^{x_2}$ 是可测集 $E_j^{x_2}$ 的递减交，$E^{x_2}$ 为 $\mu_1$-可测，且 $f(x_2)$ 有定义。此外，因为 $E_1\in\mathcal A_\sigma$ 且 $(\mu_1\times\mu_2)(E_1)<\infty$，有 $f_j(x_2)\to f(x_2)$；故 $f(x_2)$ 可测。又 $\{f_j(x_2)\}$ 是递减的非负函数列，因此
$$\int_{X_2}f(x_2)\,d\mu_2(x_2)=\lim_{j\to\infty}\int_{X_2}f_j(x_2)\,d\mu_2(x_2),$$
于是 (7) 在 $(\mu_1\times\mu_2)(E)<\infty$ 时成立。由于 $\mu_1,\mu_2$ 都是 $\sigma$-有限的，可取递增列 $F_1\subset F_2\subset\cdots\subset F_j\subset\cdots\subset X_1$ 与 $G_1\subset G_2\subset\cdots\subset G_j\subset\cdots\subset X_2$，使 $\bigcup_{j=1}^{\infty}F_j=X_1$、$\bigcup_{j=1}^{\infty}G_j=X_2$，并且对所有 $j$ 都有 $\mu_1(F_j)<\infty$、$\mu_2(G_j)<\infty$。只需将 $E$ 换成 $E_j=E\cap(F_j\times G_j)$，再令 $j\to\infty$，便得到一般结论。$\square$

现在将上述命题推广到 $X_1\times X_2$ 中任意可测集 $E$，即 $E\in\mathcal M$。

**命题 3.2**：若 $E$ 是 $X$ 中任意可测集，则命题 3.1 的结论仍成立，不过我们只断言对几乎处处的 $x_2\in X_2$，$E^{x_2}$ 是 $\mu_1$-可测的，且 $\mu_1(E^{x_2})$ 有定义。

*证明*：先考虑 $E$ 是零测集的情形。由命题 1.6，存在 $F\in\mathcal A_{\sigma\delta}$，使 $E\subset F$ 且 $(\mu_1\times\mu_2)(F)=0$。对每个 $x_2$，有 $E^{x_2}\subset F^{x_2}$；由 (7)，对几乎处处的 $x_2$，$F^{x_2}$ 的 $\mu_1$-测度为零。由于 $\mu_1$ 完备，$E^{x_2}$ 对这些 $x_2$ 可测且测度为零。因此，当 $E$ 为零测集时，所需结论成立。原文此处将“$\mu_1$ 完备”误写为“$\mu_2$ 完备”；由于截面 $E^{x_2}$ 是 $X_1$ 的子集，应使用 $\mu_1$ 的完备性。

若去掉 $E$ 为零测集的假设，再次应用命题 1.6，可找到 $F\in\mathcal A_{\sigma\delta}$，$F\supset E$，使 $F\setminus E=Z$ 是零测集。由于 $F^{x_2}\setminus E^{x_2}=Z^{x_2}$，应用刚才证明的零测集情形可知，对几乎处处的 $x_2$，$E^{x_2}$ 可测，且 $\mu_1(E^{x_2})=\mu_1(F^{x_2})-\mu_1(Z^{x_2})$。命题得证。$\square$

由此得到推广第二章 Fubini 定理的主要结果。

**定理 3.3**：在上述设定下，设 $f(x_1,x_2)$ 是 $(X_1\times X_2,\mu_1\times\mu_2)$ 上的可积函数。

(i) 对几乎处处的 $x_2\in X_2$，截面 $f^{x_2}(x_1)=f(x_1,x_2)$ 在 $(X_1,\mu_1)$ 上可积。

(ii) 函数 $\int_{X_1}f(x_1,x_2)\,d\mu_1$ 是 $X_2$ 上的可积函数。

(iii) 有
$$\int_{X_2}\left(\int_{X_1}f(x_1,x_2)\,d\mu_1\right)d\mu_2=\int_{X_1\times X_2}f\,d(\mu_1\times\mu_2).$$

*证明*：注意，若所需结论对有限个函数成立，则对它们的线性组合也成立。特别地，只需假设 $f$ 非负。当 $f=\chi_E$ 且 $E$ 是有限测度集时，所需证明包含在命题 3.2 中。因此结论对简单函数也成立。再由单调收敛定理，结论对所有非负函数成立，定理得证。$\square$

一般而言，上述构造出的乘积空间 $(X,\mathcal M,\mu)$ 并不完备。不过，若按练习 2 定义完备化空间 $(\overline X,\overline{\mathcal M},\overline\mu)$，该定理在完备化空间中仍成立。证明只需对命题 3.2 的论证稍作修改。
