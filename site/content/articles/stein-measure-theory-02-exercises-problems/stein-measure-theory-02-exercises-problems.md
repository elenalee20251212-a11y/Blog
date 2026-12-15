---
title: Real Analysis 第二章 习题与问题
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 11
---

# 2 积分理论

## 5 练习

**练习 1**：给定集合族 $F_1,F_2,\ldots,F_n$，构造另一集合族 $F_1^*,F_2^*,\ldots,F_N^*$，其中 $N=2^n-1$，使得 $\bigcup_{k=1}^{n}F_k=\bigcup_{j=1}^{N}F_j^*$，集合族 $\{F_j^*\}$ 两两不交；并且对每个 $k$，$F_k=\bigcup_{F_j^*\subset F_k}F_j^*$。提示：考虑 $2^n$ 个集合 $F_1'\cap F_2'\cap\cdots\cap F_n'$，其中每个 $F_k'$ 都取 $F_k$ 或 $F_k^c$。

**练习 2**：类似命题 2.5，证明：若 $f$ 在 $\mathbb{R}^d$ 上可积且 $\delta>0$，则当 $\delta\to1$ 时，$f(\delta x)$ 在 $L^1$ 范数下收敛到 $f(x)$。

**练习 3**：设 $f$ 在 $(-\pi,\pi]$ 上可积，并将其延拓为 $\mathbb{R}$ 上周期为 $2\pi$ 的函数。证明$$\int_{-\pi}^{\pi}f(x)\,dx=\int_I f(x)\,dx,$$其中 $I$ 是 $\mathbb{R}$ 中任意长度为 $2\pi$ 的区间。提示：$I$ 包含在两个相邻的、形如 $(k\pi,(k+2)\pi)$ 的区间之内。

**练习 4**：设 $f$ 在 $[0,b]$ 上可积，并且$$g(x)=\int_x^b\frac{f(t)}{t}\,dt,\qquad 0<x\le b.$$证明 $g$ 在 $[0,b]$ 上可积，且$$\int_0^b g(x)\,dx=\int_0^b f(t)\,dt.$$

**练习 5**：设 $F$ 是 $\mathbb{R}$ 中的闭集，其补集测度有限。令 $\delta(x)$ 表示 $x$ 到 $F$ 的距离，即$$\delta(x)=d(x,F)=\inf\{|x-y|:y\in F\}.$$考虑$$I(x)=\int_{\mathbb{R}}\frac{\delta(y)}{|x-y|^2}\,dy.$$
- (a) 证明 $\delta$ 连续，方法是证明它满足 Lipschitz 条件$$|\delta(x)-\delta(y)|\le|x-y|.$$
- (b) 证明对每个 $x\notin F$，都有 $I(x)=\infty$。
- (c) 证明对几乎所有 $x\in F$，都有 $I(x)<\infty$。考虑到 Lipschitz 条件只在 $I$ 的被积函数中约去一个 $|x-y|$ 的因子，这一结论或许会令人惊讶。提示：考察 $\int_F I(x)\,dx$。

**练习 6**：$f$ 在 $\mathbb{R}$ 上可积，并不必然推出当 $x\to\infty$ 时 $f(x)\to0$。

- (a) 存在 $\mathbb{R}$ 上正的连续函数 $f$，它在 $\mathbb{R}$ 上可积，但 $\limsup_{x\to\infty}f(x)=\infty$。
- (b) 但是，若进一步假设 $f$ 在 $\mathbb{R}$ 上一致连续且可积，则 $\lim_{|x|\to\infty}f(x)=0$。

提示：(a) 考虑在线段 $[n,n+1/n^3)$ 上等于 $n$ 的函数，其中 $n\ge1$，并构造它的一个连续版本。

**练习 7**：令 $\Gamma\subset\mathbb{R}^d\times\mathbb{R}$，其中 $\Gamma=\{(x,y)\in\mathbb{R}^d\times\mathbb{R}:y=f(x)\}$，并假设 $f$ 在 $\mathbb{R}^d$ 上可测。证明 $\Gamma$ 是 $\mathbb{R}^{d+1}$ 中的可测集，且 $m(\Gamma)=0$。

**练习 8**：若 $f$ 在 $\mathbb{R}$ 上可积，证明 $F(x)=\int_{-\infty}^{x}f(t)\,dt$ 一致连续。

**练习 9**：**切比雪夫不等式**。设 $f\ge0$ 且可积。若 $\alpha>0$，并令 $E_\alpha=\{x:f(x)>\alpha\}$，证明$$m(E_\alpha)\le\frac{1}{\alpha}\int f.$$

**练习 10**：设 $f\ge0$，令 $E_{2^k}=\{x:f(x)>2^k\}$、$F_k=\{x:2^k<f(x)\le2^{k+1}\}$。若 $f$ 几乎处处有限，则$$\bigcup_{k=-\infty}^{\infty}F_k=\{f(x)>0\},$$并且各 $F_k$ 两两不交。证明，$f$ 可积当且仅当$$\sum_{k=-\infty}^{\infty}2^k m(F_k)<\infty, \quad\text{当且仅当}\quad \sum_{k=-\infty}^{\infty}2^k m(E_{2^k})<\infty.$$利用此结果验证以下断言。令$$f(x)= \begin{cases} |x|^{-a},&|x|\le1,\\ 0,&\text{其他情形}, \end{cases} \qquad g(x)= \begin{cases} |x|^{-b},&|x|>1,\\ 0,&\text{其他情形}. \end{cases}$$则 $f$ 在 $\mathbb{R}^d$ 上可积当且仅当 $a<d$；$g$ 在 $\mathbb{R}^d$ 上可积当且仅当 $b>d$。

**练习 11**：证明：若实值函数 $f$ 在 $\mathbb{R}^d$ 上可积，且对每个可测集 $E$ 都有 $\int_E f(x)\,dx\ge0$，则 $f(x)\ge0$ 几乎处处。由此推出，若对每个可测集 $E$ 都有 $\int_E f(x)\,dx=0$，则 $f(x)=0$ 几乎处处。

**练习 12**：证明存在 $f\in L^1(\mathbb{R}^d)$ 和一列 $f_n\in L^1(\mathbb{R}^d)$，使得$$\|f-f_n\|_{L^1}\longrightarrow0,$$但对任何 $x$，$f_n(x)$ 都不收敛到 $f(x)$。提示：在 $\mathbb{R}$ 中令 $f_n=\chi_{I_n}$，其中 $\{I_n\}$ 是适当选取、满足 $m(I_n)\to0$ 的区间列。

**练习 13**：举例说明存在两个可测集 $A,B$，使得 $A+B$ 不可测。提示：在 $\mathbb{R}^2$ 中取 $A=\{0\}\times[0,1]$、$B=N\times\{0\}$。

**练习 14**：上一章练习 6 已知，对 $\mathbb{R}^d$ 中半径为 $r$ 的球 $B$，有 $m(B)=v_dr^d$，其中 $v_d=m(B_1)$，$B_1$ 是单位球。现在计算常数 $v_d$。

- (a) 当 $d=2$ 时，利用推论 3.8 证明$$v_2=2\int_{-1}^{1}(1-x^2)^{1/2}\,dx,$$进而由初等微积分得 $v_2=\pi$。
- (b) 用类似方法证明$$v_d=2v_{d-1}\int_0^1(1-x^2)^{(d-1)/2}\,dx.$$
- (c) 结果为$$v_d=\frac{\pi^{d/2}}{\Gamma(d/2+1)}.$$另一种推导见下文第六章练习 5。关于 Gamma 函数和 Beta 函数的相关事实见第二册第六章。

**练习 15**：考虑定义在 $\mathbb{R}$ 上的函数$$f(x)= \begin{cases} x^{-1/2},&0<x<1,\\ 0,&\text{其他情形}. \end{cases}$$给定有理数 $\mathbb{Q}$ 的一个固定枚举 $\{r_n\}_{n=1}^{\infty}$，令$$F(x)=\sum_{n=1}^{\infty}2^{-n}f(x-r_n).$$证明 $F$ 可积，因而定义 $F$ 的级数在 $\mathbb{R}$ 上几乎处处收敛。不过要注意，该级数在每个区间上都无界；事实上，任何几乎处处等于 $F$ 的函数 $\widetilde F$ 在任意区间上都无界。

**练习 16**：设 $f$ 在 $\mathbb{R}^d$ 上可积。若 $\delta=(\delta_1,\ldots,\delta_d)$ 是由非零实数组成的 $d$ 元组，并令$$f^\delta(x)=f(\delta x)=f(\delta_1x_1,\ldots,\delta_dx_d),$$证明 $f^\delta$ 可积，且$$\int_{\mathbb{R}^d}f^\delta(x)\,dx =|\delta_1|^{-1}\cdots|\delta_d|^{-1}\int_{\mathbb{R}^d}f(x)\,dx.$$

**练习 17**：设 $f$ 定义在 $\mathbb{R}^2$ 上如下：当 $n\ge0$、$n\le x<n+1$ 且 $n\le y<n+1$ 时，$f(x,y)=a_n$；当 $n\ge0$、$n\le x<n+1$ 且 $n+1\le y<n+2$ 时，$f(x,y)=-a_n$；其他情形 $f(x,y)=0$。这里 $a_n=\sum_{k\le n}b_k$，$\{b_k\}$ 是满足 $\sum_{k=0}^{\infty}b_k=s<\infty$ 的正数列。

- (a) 验证每个截面 $f^y$ 和 $f_x$ 都可积。并且对所有 $x$，都有 $\int f_x(y)\,dy=0$，从而 $\int\left(\int f(x,y)\,dy\right)dx=0$。
- (b) 然而，当 $0\le y<1$ 时，$\int f^y(x)\,dx=a_0$；当 $n\le y<n+1$ 且 $n\ge1$ 时，$\int f^y(x)\,dx=a_n-a_{n-1}$。因此 $y\mapsto\int f^y(x)\,dx$ 在 $(0,\infty)$ 上可积，并且$$\int\left(\int f(x,y)\,dx\right)dy=s.$$
- (c) 注意 $\int_{\mathbb{R}\times\mathbb{R}}|f(x,y)|\,dx\,dy=\infty$。

**练习 18**：设 $f$ 是定义在 $[0,1]$ 上的有限值可测函数，并假设 $|f(x)-f(y)|$ 在 $[0,1]\times[0,1]$ 上可积。证明 $f(x)$ 在 $[0,1]$ 上可积。

**练习 19**：设 $f$ 在 $\mathbb{R}^d$ 上可积。对每个 $\alpha>0$，令 $E_\alpha=\{x:|f(x)|>\alpha\}$。证明$$\int_{\mathbb{R}^d}|f(x)|\,dx=\int_0^\infty m(E_\alpha)\,d\alpha.$$

**练习 20**：本章 Fubini 定理之前的讨论指出，可测集的某些截面可能不可测。若只考虑 Borel 可测函数和 Borel 集，就可以避开这个问题。证明：若 $E$ 是 $\mathbb{R}^2$ 中的 Borel 集，则对每个 $y$，截面 $E^y$ 都是 $\mathbb{R}$ 中的 Borel 集。提示：考虑所有满足“每个截面 $E^y$ 都是 $\mathbb{R}$ 中 Borel 集”这一性质的 $\mathbb{R}^2$ 子集 $E$ 所成的类 $\mathcal C$。验证 $\mathcal C$ 是包含所有开集的 $\sigma$-代数。

**练习 21**：设 $f,g$ 是 $\mathbb{R}^d$ 上的可测函数。

- (a) 证明 $f(x-y)g(y)$ 在 $\mathbb{R}^{2d}$ 上可测。
- (b) 若 $f,g$ 在 $\mathbb{R}^d$ 上可积，证明 $f(x-y)g(y)$ 在 $\mathbb{R}^{2d}$ 上可积。
- (c) 回忆 $f$ 与 $g$ 的卷积定义为$$(f*g)(x)=\int_{\mathbb{R}^d}f(x-y)g(y)\,dy.$$证明对几乎所有 $x$，$f*g$ 都有定义，也就是说，对几乎所有 $x$，函数 $y\mapsto f(x-y)g(y)$ 在 $\mathbb{R}^d$ 上可积。
- (d) 证明只要 $f,g$ 可积，$f*g$ 就可积，并且$$\|f*g\|_{L^1(\mathbb{R}^d)} \le\|f\|_{L^1(\mathbb{R}^d)}\|g\|_{L^1(\mathbb{R}^d)},$$若 $f,g\ge0$，则等号成立。
- (e) 可积函数 $f$ 的 Fourier 变换定义为$$\widehat f(\xi)=\int_{\mathbb{R}^d}f(x)e^{-2\pi i x\cdot\xi}\,dx.$$验证 $\widehat f$ 有界且关于 $\xi$ 连续。证明对每个 $\xi$ 都有$$\widehat{(f*g)}(\xi)=\widehat f(\xi)\widehat g(\xi).$$

**练习 22**：证明若 $f\in L^1(\mathbb{R}^d)$ 且$$\widehat f(\xi)=\int_{\mathbb{R}^d}f(x)e^{-2\pi i x\cdot\xi}\,dx,$$则当 $|\xi|\to\infty$ 时 $\widehat f(\xi)\to0$。（这就是 Riemann–Lebesgue 引理。）提示：写成 $\widehat f(\xi)=\frac12\int_{\mathbb{R}^d}\bigl[f(x)-f(x-\xi')\bigr]e^{-2\pi i x\cdot\xi}\,dx$，其中 $\xi'=\frac12\frac{\xi}{|\xi|^2}$，并使用命题 2.5。

**练习 23**：作为 Fourier 变换的一个应用，证明不存在 $I\in L^1(\mathbb{R}^d)$，使得$$f*I=f\qquad\text{对所有 }f\in L^1(\mathbb{R}^d).$$

**练习 24**：考虑卷积$$(f*g)(x)=\int_{\mathbb{R}^d}f(x-y)g(y)\,dy.$$
- (a) 证明若 $f$ 可积且 $g$ 有界，则 $f*g$ 一致连续。
- (b) 若进一步假设 $g$ 可积，证明当 $|x|\to\infty$ 时 $(f*g)(x)\to0$。

**练习 25**：证明对每个 $\epsilon>0$，函数 $F(\xi)=\frac{1}{(1+|\xi|^2)^\epsilon}$ 是某个 $L^1$ 函数的 Fourier 变换。提示：令 $K_\delta(x)=e^{-\pi|x|^2/\delta}\delta^{-d/2}$，考虑 $f(x)=\int_0^\infty K_\delta(x)e^{-\pi\delta}\delta^{\epsilon-1}\,d\delta$。利用 Fubini 定理证明 $f\in L^1(\mathbb{R}^d)$，并且$$\widehat f(\xi)=\int_0^\infty e^{-\pi\delta|\xi|^2}e^{-\pi\delta}\delta^{\epsilon-1}\,d\delta.$$计算最后的积分，得到 $\pi^{-\epsilon}\Gamma(\epsilon)(1+|\xi|^2)^{-\epsilon}$。这里 $\Gamma(s)$ 是由 $\Gamma(s)=\int_0^\infty e^{-t}t^{s-1}\,dt$ 定义的 Gamma 函数。

## 6 问题

**问题 1**：若 $f$ 在 $[0,2\pi]$ 上可积，则当 $|n|\to\infty$ 时 $\int_0^{2\pi}f(x)e^{-inx}\,dx\longrightarrow0$。由此证明：若 $E\subset[0,2\pi]$ 可测，则对任意数列 $\{u_n\}$，$$\int_E\cos^2(nx+u_n)\,dx\longrightarrow\frac{m(E)}{2} \qquad\text{当 }n\to\infty.$$提示：见练习 22。

**问题 2**：证明 Cantor–Lebesgue 定理：若级数$$\sum_{n=0}^{\infty}A_n(x)=\sum_{n=0}^{\infty}(a_n\cos nx+b_n\sin nx)$$在一个正测度集合（尤其是对所有 $x$）上收敛，则当 $n\to\infty$ 时 $a_n\to0$ 且 $b_n\to0$。提示：注意 $A_n(x)\to0$ 在某个正测度集合 $E$ 上一致成立。

**问题 3**：若对每个 $\epsilon>0$，$$m(\{x:|f_k(x)-f_\ell(x)|>\epsilon\})\longrightarrow0 \qquad\text{当 }k,\ell\to\infty,$$则称 $\mathbb{R}^d$ 上的可测函数列 $\{f_k\}$ 关于测度是 Cauchy 列。若对每个 $\epsilon>0$，$$m(\{x:|f_k(x)-f(x)|>\epsilon\})\longrightarrow0 \qquad\text{当 }k\to\infty,$$则称 $\{f_k\}$ 依测度收敛到（可测）函数 $f$。这一概念与概率论中的“依概率收敛”相同。证明：若一列可积函数 $\{f_k\}$ 在 $L^1$ 中收敛到 $f$，则 $\{f_k\}$ 依测度收敛到 $f$。反之是否成立？

我们指出，这种收敛方式自然地出现在 Egorov 定理的证明中。

**问题 4**：我们已在第一章练习 8 中看到，若 $E\subset\mathbb{R}^d$ 可测，且 $L$ 是 $\mathbb{R}^d$ 到 $\mathbb{R}^d$ 的线性变换，则 $L(E)$ 也可测；若 $E$ 测度为零，则 $L(E)$ 也测度为零。定量结论是$$m(L(E))=|\det(L)|\,m(E).$$特别地，注意 Lebesgue 测度在旋转下不变。（这一特殊情形也见下一章练习 26。）下面用 Fubini 定理证明上述恒等式。

- (a) 先考虑 $d=2$、$L$ 为单位上三角剪切变换的情形：$x'=x+ay,\ y'=y$。则$$\chi_{L(E)}(x,y)=\chi_E(L^{-1}(x,y))=\chi_E(x-ay,y).$$因此，由测度的平移不变性，

$$

\begin{aligned}
m(L(E))
&=\int_{\mathbb{R}}\left(\int_{\mathbb{R}}\chi_E(x-ay,y)\,dx\right)dy\\
&=\int_{\mathbb{R}}\left(\int_{\mathbb{R}}\chi_E(x,y)\,dx\right)dy\\
&=m(E).
\end{aligned}
$$

- (b) 类似地，若 $L$ 是单位下三角剪切变换，也有 $m(L(E))=m(E)$。一般地，原书提出将 $L$ 写成 $L=L_1\Delta L_2$，其中 $L_j$ 分别是单位上三角变换和单位下三角变换，而 $\Delta$ 是对角变换。再利用第一章练习 7，得到 $m(L(E))=|\det(L)|m(E)$。

原书将上述剪切变换称为“strictly” upper/lower triangular；从给定公式可见，这里指对角元为 $1$ 的单位上/下三角变换，并非通常对角元为零的严格上/下三角变换。(a) 的原式还混用了二重积分域与迭代积分记号，并漏印一个 $dx$；这里写出各一维积分域及微分。另需注意，(b) 所给的一次三角分解并非对任意 $L$ 都成立，例如坐标交换矩阵；一般情形可使用有限个初等剪切、伸缩和坐标交换，并另行处理奇异变换。

**问题 5**：存在 $\mathbb{R}$ 上的一个序关系 $\prec$，使得对每个 $y\in\mathbb{R}$，集合 $\{x\in\mathbb{R}:x\prec y\}$ 至多可数。

该序关系的存在依赖于连续统假设；它断言：对任意无限实数子集 $S$，要么 $S$ 可数，要么 $S$ 与 $\mathbb{R}$ 等势（即存在从 $S$ 到 $\mathbb{R}$ 的双射）。<sup>6</sup>

提示：取 $\mathbb{R}$ 的一个良序关系 $\prec$，定义 $X=\{y\in\mathbb{R}:\{x:x\prec y\}\text{ 不可数}\}$。若 $X$ 为空则所求已成立。否则，考虑 $X$ 的最小元 $y$，并使用连续统假设。

<sup>6</sup> 这个由 Cantor 提出的断言，和良序原理一样，独立于集合论的其他公理；因此我们也可以接受它成立。
