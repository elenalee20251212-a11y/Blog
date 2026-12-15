---
title: Real Analysis 第四章 1 Hilbert 空间 L²
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 18
---

# 4 Hilbert 空间：导论

“积分方程理论诞生不过十年，便因其内在意义及应用的重要性而广受关注。它的一些结果已经成为经典；谁也不怀疑，再过几年，每门分析课程都会专门用一章讲授它。”

M. Plancherel，1912

Hilbert 空间之所以重要，有两个原因。首先，它是欧几里得空间自然的无限维推广，因此保有我们熟悉的正交性，并兼有完备性这一重要性质。其次，Hilbert 空间理论既提供概念框架，也提供一种语言，使分析中的若干基本论证可以在更抽象的背景下表述。

对我们而言，它与积分理论的直接联系来自 Lebesgue 空间 $L^2(\mathbb R^d)$ 这一例子。相关的例子 $L^2([−\pi,\pi])$ 则把 Hilbert 空间与 Fourier 级数联系起来。后一 Hilbert 空间还可以用一种优雅的方式分析单位圆盘内有界全纯函数的边界行为。

与熟悉的有限维情形一样，Hilbert 空间理论的一个基本方面是研究其线性变换。本章旨在导论，因此只简要讨论几类算子：酉映射、投影、线性泛函和紧算子。

## 1 $L^2$ Hilbert 空间

Hilbert 空间的一个首要例子，是 $\mathbb R^d$ 上平方可积函数组成的集合，记为 $L^2(\mathbb R^d)$。它由满足
$$
\int_{\mathbb R^d}|f(x)|^2\,dx<\infty
$$
的所有复值可测函数 $f$ 组成。

$f$ 的相应 $L^2(\mathbb R^d)$ 范数定义为
$$
\|f\|_{L^2(\mathbb R^d)}=\left(\int_{\mathbb R^d}|f(x)|^2\,dx\right)^{1/2}.
$$
读者可将上述定义与第二章第二节中可积函数空间 $L^1(\mathbb R^d)$ 及其范数相比较。二者的一个关键区别是：$L^2$ 有内积，而 $L^1$ 没有。这两个空间之间的一些包含关系将在练习 5 中讨论。

空间 $L^2(\mathbb R^d)$ 自然带有如下内积：
$$
(f,g)=\int_{\mathbb R^d}f(x)\overline{g(x)}\,dx,\qquad f,g\in L^2(\mathbb R^d),
$$
而它与 $L^2$ 范数密切相关，因为
$$
(f,f)^{1/2}=\|f\|_{L^2(\mathbb R^d)}.
$$
与可积函数的情形一样，条件 $\|f\|_{L^2(\mathbb R^d)}=0$ 只说明 $f(x)=0$ 几乎处处。因此，我们实际上把几乎处处相等的函数视为同一个元素，并把 $L^2(\mathbb R^d)$ 定义为按此等价关系得到的等价类空间。不过在实际讨论中，通常把 $L^2(\mathbb R^d)$ 的元素当作函数来想象，而不把它们看作函数的等价类。

要使内积 $(f,g)$ 的定义有意义，需知道只要 $f,g\in L^2(\mathbb R^d)$，函数 $f\overline g$ 就在 $\mathbb R^d$ 上可积。下一命题汇总了这一点及平方可积函数空间的其他基本性质。除非另有说明，本章后文用 $\|\cdot\|$ 表示 $L^2$ 范数，省略下标 $L^2(\mathbb R^d)$。

**命题 1.1**：空间 $L^2(\mathbb R^d)$ 具有下列性质：

(i) $L^2(\mathbb R^d)$ 是向量空间。

(ii) 只要 $f,g\in L^2(\mathbb R^d)$，函数 $f(x)\overline{g(x)}$ 就可积，并且 Cauchy–Schwarz 不等式成立：$|(f,g)|\le\|f\|\,\|g\|$。

(iii) 若固定 $g\in L^2(\mathbb R^d)$，则映射 $f\mapsto(f,g)$ 关于 $f$ 线性，并且 $(f,g)=\overline{(g,f)}$。

(iv) 三角不等式成立：$\|f+g\|\le\|f\|+\|g\|$。

*证明*：若 $f,g\in L^2(\mathbb R^d)$，由 $|f(x)+g(x)|\le2\max(|f(x)|,|g(x)|)$，可得
$$
|f(x)+g(x)|^2\le4\bigl(|f(x)|^2+|g(x)|^2\bigr),
$$
因而
$$
\int|f+g|^2\le4\int|f|^2+4\int|g|^2<\infty.
$$
所以 $f+g\in L^2(\mathbb R^d)$。另外，若 $\lambda\in\mathbb C$，显然 $\lambda f\in L^2(\mathbb R^d)$，性质 (i) 得证。

为说明 $f,g\in L^2(\mathbb R^d)$ 时 $f\overline g$ 可积，只需回忆：对所有 $A,B\ge0$，有 $2AB\le A^2+B^2$。因此
$$
\tag{1}
\int|f\overline g|\le\frac12\bigl(\|f\|^2+\|g\|^2\bigr).
$$

为证明 Cauchy–Schwarz 不等式，先注意，若 $\|f\|=0$ 或 $\|g\|=0$，则 $f\overline g=0$ 几乎处处，因而 $(f,g)=0$，不等式显然成立。接着假设 $\|f\|=\|g\|=1$，则所需不等式为 $|(f,g)|\le1$。这是因为 $|(f,g)|\le\int|f\overline g|$，再由 (1) 得出该结论。最后，若 $\|f\|$ 与 $\|g\|$ 均非零，令
$$
\widetilde f=f/\|f\|,\qquad\widetilde g=g/\|g\|,
$$
于是 $\|\widetilde f\|=\|\widetilde g\|=1$。由刚才的观察，$| (\widetilde f,\widetilde g)|\le1$。两边乘以 $\|f\|\|g\|$，即得 Cauchy–Schwarz 不等式。

性质 (iii) 来自积分的线性。最后，利用 Cauchy–Schwarz 不等式证明三角不等式：
$$
\begin{aligned}
\|f+g\|^2&=(f+g,f+g)\\
&=\|f\|^2+(f,g)+(g,f)+\|g\|^2\\
&\le\|f\|^2+2|(f,g)|+\|g\|^2\\
&\le\|f\|^2+2\|f\|\,\|g\|+\|g\|^2\\
&=(\|f\|+\|g\|)^2.
\end{aligned}
$$
开平方即完成证明。

现在考察 $L^2(\mathbb R^d)$ 中的极限概念。$L^2$ 上的范数诱导出度量 $d$：若 $f,g\in L^2(\mathbb R^d)$，则
$$
d(f,g)=\|f-g\|_{L^2(\mathbb R^d)}.
$$
若数列 $\{f_n\}\subset L^2(\mathbb R^d)$ 满足当 $n,m\to\infty$ 时 $d(f_n,f_m)\to0$，则称它为 Cauchy 列。若存在 $f\in L^2(\mathbb R^d)$ 使当 $n\to\infty$ 时 $d(f_n,f)\to0$，则称该数列收敛到 $f$。

**定理 1.2**：度量空间 $L^2(\mathbb R^d)$ 是完备的。

换言之，$L^2(\mathbb R^d)$ 中的每个 Cauchy 列都收敛到该空间中的一个函数。与 Riemann 可积函数的情形形成鲜明对照的是，这一定理生动地说明 Lebesgue 积分理论有何用处。我们将在下面第三节进一步讨论这一点及其与 Fourier 级数的关系。

*证明*：这里的论证与第二章证明 $L^1$ 完备性的论证十分相似。设 $\{f_n\}_{n=1}^{\infty}$ 是 $L^2$ 中的 Cauchy 列。取其子列 $\{f_{n_k}\}_{k=1}^{\infty}$，使对所有 $k\ge1$，
$$
\|f_{n_{k+1}}-f_{n_k}\|\le2^{-k}.
$$
考虑下列级数：
$$
f(x)=f_{n_1}(x)+\sum_{k=1}^{\infty}\bigl(f_{n_{k+1}}(x)-f_{n_k}(x)\bigr),
$$
以及
$$
g(x)=|f_{n_1}(x)|+\sum_{k=1}^{\infty}|f_{n_{k+1}}(x)-f_{n_k}(x)|,
$$
和相应的部分和：
$$
S_K(f)(x)=f_{n_1}(x)+\sum_{k=1}^{K}\bigl(f_{n_{k+1}}(x)-f_{n_k}(x)\bigr),
$$
以及
$$
S_K(g)(x)=|f_{n_1}(x)|+\sum_{k=1}^{K}|f_{n_{k+1}}(x)-f_{n_k}(x)|.
$$
由三角不等式，
$$
\begin{aligned}
\|S_K(g)\|&\le\|f_{n_1}\|+\sum_{k=1}^{K}\|f_{n_{k+1}}-f_{n_k}\|\\
&\le\|f_{n_1}\|+\sum_{k=1}^{K}2^{-k}.
\end{aligned}
$$
令 $K\to\infty$，并应用单调收敛定理，得到 $\int|g|^2<\infty$。由于 $|f|\le g$，故 $f\in L^2(\mathbb R^d)$。特别地，定义 $f$ 的级数几乎处处收敛；又由该望远镜级数的构造，第 $K-1$ 个部分和恰为 $f_{n_K}$，因此
$$
f_{n_k}(x)\longrightarrow f(x)\qquad\text{对几乎处处的 }x.
$$
还需证明 $f_{n_k}\to f$ 在 $L^2(\mathbb R^d)$ 中也成立。只需注意对所有 $K$，$|f-S_K(f)|^2\le(2g)^2$，并应用控制收敛定理，即得当 $k\to\infty$ 时 $\|f_{n_k}-f\|\to0$。

证明的最后一步是利用 $\{f_n\}$ 为 Cauchy 列这一事实。给定 $\epsilon>0$，存在 $N$，使得只要 $n,m>N$，就有 $\|f_n-f_m\|<\epsilon/2$。若选取 $n_k>N$ 且 $\|f_{n_k}-f\|<\epsilon/2$，则由三角不等式，只要 $n>N$，
$$
\|f_n-f\|\le\|f_n-f_{n_k}\|+\|f_{n_k}-f\|<\epsilon.
$$
定理得证。

$L^2(\mathbb R^d)$ 的另一个有用性质如下。

**定理 1.3**：空间 $L^2(\mathbb R^d)$ 是可分的，即存在 $L^2(\mathbb R^d)$ 中的可数元素族 $\{f_k\}$，使其线性组合在 $L^2(\mathbb R^d)$ 中稠密。

*证明*：考虑形如 $r\chi_R(x)$ 的函数族，其中 $r$ 是实部、虚部均为有理数的复数，$R$ 是坐标为有理数的 $\mathbb R^d$ 中矩形。我们断言，这类函数的有限线性组合在 $L^2(\mathbb R^d)$ 中稠密。

设 $f\in L^2(\mathbb R^d)$ 且 $\epsilon>0$。对每个 $n\ge1$，定义
$$
g_n(x)=\begin{cases}f(x),&|x|\le n\text{ 且 }|f(x)|\le n,\\0,&\text{其他情形。}\end{cases}
$$
则 $|f-g_n|^2\le4|f|^2$，并且 $g_n(x)\to f(x)$ 几乎处处。<sup>1</sup> 由控制收敛定理，$\|f-g_n\|_{L^2(\mathbb R^d)}\to0$，故存在 $N$ 使 $\|f-g_N\|_{L^2(\mathbb R^d)}<\epsilon/2$。

令 $g=g_N$。注意 $g$ 有界且支集有界，因而 $g\in L^1(\mathbb R^d)$。于是可取阶梯函数 $\varphi$，使 $|\varphi|\le N$ 且 $\int|g-\varphi|<\epsilon^2/(16N)$（第二章定理 2.4）。将 $\varphi$ 的标准形式中出现的系数和矩形分别替换为实部、虚部为有理数的复数及坐标为有理数的矩形，可得函数 $\psi$，使 $|\psi|\le N$ 且 $\int|g-\psi|<\epsilon^2/(8N)$。最后注意
$$
\int|g-\psi|^2\le2N\int|g-\psi|<\epsilon^2/4.
$$
因此 $\|g-\psi\|<\epsilon/2$，故 $\|f-\psi\|<\epsilon$，证明完成。

<sup>1</sup> 按定义，$f\in L^2(\mathbb R^d)$ 意味着 $|f|^2$ 可积，因此几乎处处 $f(x)$ 有限。

