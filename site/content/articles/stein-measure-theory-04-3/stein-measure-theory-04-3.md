---
title: Real Analysis 第四章 3 Fourier 级数与 Fatou 定理
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 20
---

# 4 Hilbert 空间：导论

## 3 Fourier 级数与 Fatou 定理

我们已经看到 Hilbert 空间与 Fourier 级数的一些初等事实之间存在有趣联系。这里要进一步探讨这一思想，并将它与复分析联系起来。

研究 Fourier 级数时，自然先考虑 $[-\pi,\pi]$ 上所有可积函数这一更大的函数类。由 Cauchy–Schwarz 不等式以及区间 $[-\pi,\pi]$ 测度有限可知，$L^2([−\pi,\pi])\subset L^1([−\pi,\pi])$。因此，若 $f\in L^1([−\pi,\pi])$ 且 $n\in\mathbb Z$，定义 $f$ 的第 $n$ 个 Fourier 系数为
$$
a_n=\frac1{2\pi}\int_{-\pi}^{\pi}f(x)e^{-inx}\,dx.
$$

函数 $f$ 的 Fourier 级数形式上为 $\sum_{n=-\infty}^{\infty}a_ne^{inx}$。我们写作
$$
f(x)\sim\sum_{n=-\infty}^{\infty}a_ne^{inx}
$$
来表示右侧的和是左侧函数的 Fourier 级数。至此发展的理论自然推广了第一册中得到的一些早期结果。

**定理 3.1**：设 $f$ 在 $[-\pi,\pi]$ 上可积。

(i) 若对所有 $n$ 都有 $a_n=0$，则几乎处处 $f(x)=0$。

(ii) 当 $r\to1$ 且 $r<1$ 时，$\sum_{n=-\infty}^{\infty}a_nr^{|n|}e^{inx}$ 几乎处处收敛到 $f(x)$。

第二个结论称为 $f$ 的 Fourier 级数几乎处处 Abel 求和。注意，由于 $|a_n|\le\frac1{2\pi}\int_{-\pi}^{\pi}|f(x)|\,dx$，对每个 $0\le r<1$，级数 $\sum a_nr^{|n|}e^{inx}$ 绝对且一致收敛。

*证明*：第一个结论是第二个结论的直接推论。为证明第二个结论，回忆 Poisson 核的恒等式
$$
\sum_{n=-\infty}^{\infty}r^{|n|}e^{iny}=P_r(y)=\frac{1-r^2}{1-2r\cos y+r^2}.
$$
从给定的 $f\in L^1([−\pi,\pi])$ 出发，将它延拓为 $\mathbb R$ 上周期为 $2\pi$ 的函数。<sup>3</sup> 下面证明对每个 $x$，
$$
\tag{3}
\sum_{n=-\infty}^{\infty}a_nr^{|n|}e^{inx}=\frac1{2\pi}\int_{-\pi}^{\pi}f(x-y)P_r(y)\,dy.
$$
事实上，由控制收敛定理，右侧等于
$$
\sum_{n=-\infty}^{\infty}r^{|n|}\frac1{2\pi}\int_{-\pi}^{\pi}f(x-y)e^{iny}\,dy.
$$
此外，对每个 $x,n$，
$$
\begin{aligned}
\int_{-\pi}^{\pi}f(x-y)e^{iny}\,dy
&=\int_{-\pi+x}^{\pi+x}f(y)e^{in(x-y)}\,dy\\
&=e^{inx}\int_{-\pi}^{\pi}f(y)e^{-iny}\,dy=e^{inx}2\pi a_n.
\end{aligned}
$$
第一个等号来自平移不变性（见第二章第三节），第二个等号来自如下事实：若 $F$ 是周期为 $2\pi$ 的函数，$I$ 是任意长度为 $2\pi$ 的区间，则 $\int_{-\pi}^{\pi}F(y)\,dy=\int_IF(y)\,dy$（第二章练习 3）。至此恒等式 (3) 得证。现在应用恒等逼近的相关结论（第三章定理 2.1 与例 4），可知 (3) 左边在 $f$ 的每个 Lebesgue 点都趋于 $f(x)$，因而几乎处处收敛。严格地说，定理的假设要求 $f$ 在整个 $\mathbb R$ 上可积。可将周期函数在 $[-2\pi,2\pi]$ 外置为零，从而使其可积；对修改后的 $f$，只要 $x\in[-\pi,\pi]$，(3) 仍成立。

<sup>3</sup> 不妨假设 $f(\pi)=f(-\pi)$，从而使周期延拓没有歧义。

现在回到限制更强的 $L^2$ 情形，并在 Fourier 级数的背景下表述定理 2.3 的主要结论。若 $f\in L^2([−\pi,\pi])$，仍记
$$
a_n=\frac1{2\pi}\int_{-\pi}^{\pi}f(x)e^{-inx}\,dx.
$$

**定理 3.2**：设 $f\in L^2([−\pi,\pi])$。则：

(i) Parseval 关系成立：
$$
\sum_{n=-\infty}^{\infty}|a_n|^2=\frac1{2\pi}\int_{-\pi}^{\pi}|f(x)|^2\,dx.
$$

(ii) 映射 $f\mapsto\{a_n\}$ 是 $L^2([−\pi,\pi])$ 与 $\ell^2(\mathbb Z)$ 之间的酉对应。

(iii) $f$ 的 Fourier 级数在 $L^2$ 范数下收敛到 $f$，即
$$
\frac1{2\pi}\int_{-\pi}^{\pi}|f(x)-S_N(f)(x)|^2\,dx\longrightarrow0,\qquad N\to\infty,
$$
其中
$$
S_N(f)=\sum_{|n|\le N}a_ne^{inx}.
$$

为应用前面的结果，令 $\mathcal H=L^2([−\pi,\pi])$，内积为 $(f,g)=\frac1{2\pi}\int_{-\pi}^{\pi}f(x)\overline{g(x)}\,dx$，并取标准正交集 $\{e_k\}_{k=1}^{\infty}$ 为指数函数族 $\{e^{inx}\}_{n=-\infty}^{\infty}$，重新编号方式为：$n=0$ 时 $k=1$；$n>0$ 时 $k=2n$；$n<0$ 时 $k=2|n|-1$。由前一结论，定理 2.3 的断言 (ii) 成立，因而其余结论也都成立。由此得到 Parseval 关系，并由 (iv) 推出 $\|f-S_N(f)\|^2=\sum_{|n|>N}|a_n|^2\longrightarrow0\ (N\to\infty)$。
类似地，给定 $\{a_n\}\in\ell^2(\mathbb Z)$，当 $N,M\to\infty$ 时，$\|S_N(f)-S_M(f)\|^2\to0$。因此由 $L^2$ 的完备性，存在 $f\in L^2$，使 $\|f-S_N(f)\|\to0$；直接验证可知 $f$ 的 Fourier 系数正是 $\{a_n\}$。由此推出映射 $f\mapsto\{a_n\}$ 为满射，因而是酉映射。这是 $L^2$ 框架中的关键结论；在早先的 Riemann 可积函数框架下，该结论并不成立。事实上，$[-\pi,\pi]$ 上的 Riemann 可积函数空间 $\mathcal R$ 在此范数下不完备：它包含连续函数，但 $\mathcal R$ 本身只由有界函数组成。

### 3.1 Fatou 定理

Fatou 定理是复分析中的一个引人注目的结果。其证明结合了 Hilbert 空间、Fourier 级数和微分理论中更深刻的思想，然而定理的陈述本身并不涉及这些概念。该定理回答的问题可以简单表述如下。

　　若 $F(z)$ 在单位圆盘 $\mathbb D=\{z\in\mathbb C:|z|<1\}$ 内全纯，那么对 $F$ 施加什么条件，能保证 $F(z)$ 以适当意义收敛到单位圆上的边界值 $F(e^{i\theta})$？

一般而言，单位圆盘内的全纯函数在靠近边界时可能表现得相当不规则。不过，施加一个简单的有界性条件便足以得到强结论。若 $F$ 定义在单位圆盘 $\mathbb D$ 上，并且对点 $-\pi\le\theta\le\pi$ 存在极限
$$
\lim_{\substack{r\to1\\r<1}}F(re^{i\theta}),
$$
则称 $F$ 在圆周上的点 $\theta$ 处有**径向极限**。

**定理 3.3**：单位圆盘上有界的全纯函数 $F(re^{i\theta})$ 几乎处处存在径向极限。

*证明*：已知 $F(z)$ 在 $\mathbb D$ 内有幂级数展开 $\sum_{n=0}^{\infty}a_nz^n$；当 $z=re^{i\theta}$ 且 $r<1$ 时，该级数绝对且一致收敛。事实上，对 $r<1$，级数 $\sum_{n=0}^{\infty}a_nr^ne^{in\theta}$ 是函数 $F(re^{i\theta})$ 的 Fourier 级数，即当 $n\ge0$ 时
$$
a_nr^n=\frac1{2\pi}\int_{-\pi}^{\pi}F(re^{i\theta})e^{-in\theta}\,d\theta,\qquad n\ge0,
$$
而当 $n<0$ 时，相应积分为零。（另见第二册第三章第 7 节。）

取 $M$ 使得对所有 $z\in\mathbb D$，$|F(z)|\le M$。由 Parseval 恒等式，
$$
\sum_{n=0}^{\infty}|a_n|^2r^{2n}=\frac1{2\pi}\int_{-\pi}^{\pi}|F(re^{i\theta})|^2\,d\theta,\qquad 0\le r<1.
$$
令 $r\to1$，可知 $\sum|a_n|^2$ 收敛（且不超过 $M^2$）。现在令 $F(e^{i\theta})$ 表示其 Fourier 系数在 $n\ge0$ 时为 $a_n$、在 $n<0$ 时为 $0$ 的那个 $L^2$ 函数。因此由定理 3.1 的结论 (ii)，
$$
\sum_{n=0}^{\infty}a_nr^ne^{in\theta}\longrightarrow F(e^{i\theta})\qquad\text{对几乎处处的 }\theta,
$$
定理得证。

考察上述论证可知，同样的结论对更大的函数类也成立。为此定义 Hardy 空间 $H^2(\mathbb D)$，它由单位圆盘 $\mathbb D$ 上满足
$$
\sup_{0\le r<1}\frac1{2\pi}\int_{-\pi}^{\pi}|F(re^{i\theta})|^2\,d\theta<\infty
$$
的全纯函数 $F$ 组成。对该类中的函数 $F$，定义其“范数” $\|F\|_{H^2(\mathbb D)}$ 为上述量的平方根。

注意，有界函数属于 $H^2(\mathbb D)$；此外，用有界情形中的同一论证可知，对任意 $F\in H^2(\mathbb D)$，几乎处处存在径向极限。<sup>4</sup> 最后，$F\in H^2(\mathbb D)$ 当且仅当 $F(z)=\sum_{n=0}^{\infty}a_nz^n$ 且 $\sum_{n=0}^{\infty}|a_n|^2<\infty$；并且 $\sum_{n=0}^{\infty}|a_n|^2=\|F\|_{H^2(\mathbb D)}^2$。特别地，$H^2(\mathbb D)$ 实际上是一个 Hilbert 空间，可以看作 $\ell^2(\mathbb Z)$ 的“子空间” $\ell^2(\mathbb Z_+)$：其元素为满足 $n<0$ 时 $a_n=0$ 的所有 $\{a_n\}\in\ell^2(\mathbb Z)$。

下节将讨论子空间及与之相伴的正交投影的一些一般性质。

<sup>4</sup> 更一般的陈述见问题 5*。
