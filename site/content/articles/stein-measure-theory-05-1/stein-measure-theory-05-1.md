---
title: Real Analysis 第五章 1 L² 上的 Fourier 变换
date: 2026-10-20T16:20:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 25
---

# 5 Hilbert 空间：若干例子

## 1 $L^2$ 上的 Fourier 变换

**E. Wigner（约 1960 年）的说法**：数学家与物理学家的区别在于：对数学家而言，所有 Hilbert 空间都一样；然而对物理学家而言，真正重要的是它们各自不同的具体实现。

Hilbert 空间在分析的许多领域中都会出现。尽管“所有（无限维）Hilbert 空间都相同”这句话是众所周知的事实，但正是它们多种多样、彼此不同的具体实现及其各自的应用，使它们在数学中如此有趣。下面将通过若干例子说明这一点。

首先讨论 Plancherel 公式及由此得到的 Fourier 变换的酉性。随后通过研究属于 Hardy 空间 $H^2$ 的上半平面全纯函数，说明这些思想与复分析的关系。这个函数空间本身也是 Hilbert 空间的一种有趣实现。这里的思路类似于上一章导出单位圆盘上 Fatou 定理的想法，但更为复杂。

接着将看到，复分析与 Fourier 变换结合起来，可保证常系数线性偏微分方程存在解。证明依赖于一个基本的 $L^2$ 估计；一旦得到该估计，便可利用简单的 Hilbert 空间技巧。

最后一个例子是 Dirichlet 原理及其在调和函数边值问题中的应用。这里出现的 Hilbert 空间由 Dirichlet 积分给出，而解可借助适当的正交投影算子表示。

对 $\mathbb R^d$ 上函数 $f$，定义 Fourier 变换为
$$
\tag{1}
\widehat f(\xi)=\int_{\mathbb R^d}f(x)e^{-2\pi i x\cdot\xi}\,dx,
$$
其对应的反演公式为
$$
\tag{2}
f(x)=\int_{\mathbb R^d}\widehat f(\xi)e^{2\pi i x\cdot\xi}\,d\xi.
$$
这些公式已在若干不同背景下出现过。我们先在第一册的初等情形中考虑 Fourier 变换的性质，当时将函数限制在 Schwartz 类 $\mathcal S(\mathbb R^d)$ 中。$\mathcal S$ 由光滑（无限次可微）函数 $f$ 构成，并且对每一对多重指标 $\alpha,\beta$，函数 $x^\alpha(\frac\partial{\partial x})^\beta f$ 在 $\mathbb R^d$ 上有界。<sup>1</sup>我们曾证明，在此函数类上 Fourier 变换是双射，反演公式 (2) 成立，并且有 Plancherel 恒等式
$$
\tag{3}
\int_{\mathbb R^d}|\widehat f(\xi)|^2\,d\xi=\int_{\mathbb R^d}|f(x)|^2\,dx.
$$

现在转向更一般的函数，尤其是不连续函数。使定义 $\widehat f(\xi)$ 的积分绝对收敛的最大函数类是 $L^1(\mathbb R^d)$。第二章已证明，对此函数类成立一个（相对）反演公式。

除了上述具体事实，我们还希望在一般情形下重新建立 $f$ 与 $\widehat f$ 之间的对称性，这种对称性在 $\mathcal S$ 上成立。这正是 Hilbert 空间 $L^2(\mathbb R^d)$ 起特殊作用之处。

我们将 Fourier 变换在 $L^2(\mathbb R^d)$ 上定义为其在 $\mathcal S$ 上定义的延拓。为此，暂时用 $\mathcal F_0$ 表示定义在 Schwartz 类上的 Fourier 变换，并用 $\mathcal F$ 表示它在 $L^2$ 上的延拓。我们要证明的主要结果如下。

**定理 1.1**：最初定义在 $\mathcal S(\mathbb R^d)$ 上的 Fourier 变换 $\mathcal F_0$ 有唯一延拓 $\mathcal F$，使得 $\mathcal F$ 是 $L^2(\mathbb R^d)$ 到自身的酉映射。特别地，
$$\|\mathcal F(f)\|_{L^2(\mathbb R^d)}=\|f\|_{L^2(\mathbb R^d)}$$
对所有 $f\in L^2(\mathbb R^d)$ 成立。

这个延拓通过极限过程给出：若 Schwartz 空间中的数列 $\{f_n\}$ 在 $L^2(\mathbb R^d)$ 中收敛到 $f$，则 $\{\mathcal F_0(f_n)\}$ 将在 $L^2(\mathbb R^d)$ 中收敛到一个元素，我们把它定义为 $f$ 的 Fourier 变换。为实施这一方法，需要证明每个 $L^2$ 函数都可以用 Schwartz 空间中的元素逼近。

**引理 1.2**：$\mathcal S(\mathbb R^d)$ 在 $L^2(\mathbb R^d)$ 中稠密。换言之，对任意 $f\in L^2(\mathbb R^d)$，存在数列 $\{f_n\}\subset\mathcal S(\mathbb R^d)$，使得当 $n\to\infty$ 时，
$$\|f-f_n\|_{L^2(\mathbb R^d)}\longrightarrow0.$$

*证明*：固定 $f\in L^2(\mathbb R^d)$ 和 $\epsilon>0$。对每个 $M>0$，定义
$$
g_M(x)=\begin{cases}
f(x),&|x|\le M\text{ 且 }|f(x)|\le M,\\
0,&\text{其他情形}.
\end{cases}
$$
于是 $|f(x)-g_M(x)|\le2|f(x)|$，从而 $|f(x)-g_M(x)|^2\le4|f(x)|^2$；又因 $M\to\infty$ 时 $g_M(x)\to f(x)$ 对几乎处处的 $x$ 成立，由控制收敛定理可知，对某个 $M$ 有
$$\|f-g_M\|_{L^2(\mathbb R^d)}<\epsilon.$$

记 $g=g_M$。这个函数有界且支集有界，因此只需用 Schwartz 函数逼近 $g$。为此采用称为正则化的方法，即通过与恒等逼近作卷积来“平滑” $g$。取 $\mathbb R^d$ 上满足下列条件的函数 $\varphi(x)$：

(a) $\varphi$ 光滑（无限次可微）；

(b) $\varphi$ 的支集包含在单位球内；

(c) $\varphi\ge0$；

(d)
$$\int_{\mathbb R^d}\varphi(x)\,dx=1$$

例如，可以取
$$
\varphi(x)=\begin{cases}
c e^{-1/(1-|x|^2)},&|x|<1,\\
0,&|x|\ge1,
\end{cases}
$$
其中常数 $c$ 选取为使条件 (d) 成立。接着考虑由
$$K_\delta(x)=\delta^{-d}\varphi(x/\delta)$$
定义的恒等逼近。

关键观察是 $g*K_\delta$ 属于 $\mathcal S(\mathbb R^d)$；事实上，只要例如假设 $\delta\le1$，这些卷积函数就一致地有界，且支集都包含在同一个有界集内。由第二章恒等式 (6)，可写为
$$
\begin{aligned}
(g*K_\delta)(x)&=\int g(y)K_\delta(x-y)\,dy\\
&=\int g(x-y)K_\delta(y)\,dy.
\end{aligned}
$$
由于 $g$ 的支集包含在某个有界集内，而 $K_\delta$ 在半径为 $\delta$ 的球外为零，$g*K_\delta$ 的支集包含在一个与 $\delta$ 无关的固定有界集内。又 $g$ 按构造有界，故
$$
\begin{aligned}
|(g*K_\delta)(x)|&\le\int|g(x-y)|K_\delta(y)\,dy\\
&\le\sup_{z\in\mathbb R^d}|g(z)|\int K_\delta(y)\,dy\\
&=\sup_{z\in\mathbb R^d}|g(z)|,
\end{aligned}
$$
这说明 $g*K_\delta$ 关于 $\delta$ 一致有界。此外，由上面的第一个积分表达式可在积分号下求导，因而 $g*K_\delta$ 光滑，且它的所有阶导数的支集也都包含在某个固定有界集内。

引理的证明只需再说明 $g*K_\delta$ 在 $L^2(\mathbb R^d)$ 中收敛到 $g$。第三章定理 2.1 保证当 $\delta\to0$ 时，对几乎处处的 $x$，$|(g*K_\delta)(x)-g(x)|^2\to0$。由有界收敛定理（第二章定理 1.4）可得，当 $\delta\to0$ 时，
$$\|(g*K_\delta)-g\|^2_{L^2(\mathbb R^d)}\longrightarrow0.$$
因此，对适当的 $\delta$ 有 $\|(g*K_\delta)-g\|_{L^2(\mathbb R^d)}<\epsilon$，从而 $\|f-g*K_\delta\|_{L^2(\mathbb R^d)}<2\epsilon$；令 $\epsilon$ 取一列趋于零的数，便得到所需数列 $\{f_n\}$。证毕。

顺便指出，上述引理的证明还说明：若 $f$ 同时属于 $L^1(\mathbb R^d)$ 和 $L^2(\mathbb R^d)$，则存在数列 $\{f_n\}$，其中 $f_n\in\mathcal S(\mathbb R^d)$，且 $f_n$ 同时在 $L^1$ 范数和 $L^2$ 范数下收敛到 $f$。

我们对 $L^2(\mathbb R^d)$ 上 Fourier 变换的定义结合了 $\mathcal S$ 的上述稠密性和一般的“延拓原理”。

**引理 1.3**：设 $\mathcal H_1,\mathcal H_2$ 是 Hilbert 空间，其范数分别记为 $\|\cdot\|_1,\|\cdot\|_2$。设 $S$ 是 $\mathcal H_1$ 的稠密子空间，$T_0:S\to\mathcal H_2$ 是线性变换，且对所有 $f\in S$ 有 $\|T_0(f)\|_2\le c\|f\|_1$。则 $T_0$ 可延拓为唯一的线性变换 $T:\mathcal H_1\to\mathcal H_2$，并且对所有 $f\in\mathcal H_1$ 都有 $\|T(f)\|_2\le c\|f\|_1$。

*证明*：给定 $f\in\mathcal H_1$，取 $S$ 中收敛到 $f$ 的数列 $\{f_n\}$，并定义
$$T(f)=\lim_{n\to\infty}T_0(f_n),$$
其中极限在 $\mathcal H_2$ 中取。为证明 $T$ 定义良好，须验证该极限存在，且与用于逼近 $f$ 的数列 $\{f_n\}$ 的选择无关。首先，按构造 $\{f_n\}$ 是 $\mathcal H_1$ 中的 Cauchy 数列，由 $T_0$ 满足的不等式，
$$\|T_0(f_n)-T_0(f_m)\|_2\le c\|f_n-f_m\|_1\longrightarrow0\quad(n,m\to\infty),$$
故 $\{T_0(f_n)\}$ 是 $\mathcal H_2$ 中的 Cauchy 数列，因而收敛。

其次，设 $\{g_n\}$ 是 $S$ 中另一个在 $\mathcal H_1$ 中收敛到 $f$ 的数列。则
$$\|T_0(f_n)-T_0(g_n)\|_2\le c\|f_n-g_n\|_1,$$
而 $\|f_n-g_n\|_1\le\|f_n-f\|_1+\|f-g_n\|_1$，所以 $\{T_0(g_n)\}$ 收敛到 $\mathcal H_2$ 中一个与 $\{T_0(f_n)\}$ 极限相同的元素。

最后，若 $f_n\to f$ 且 $T_0(f_n)\to T(f)$，则 $\|f_n\|_1\to\|f\|_1$ 且 $\|T_0(f_n)\|_2\to\|T(f)\|_2$。令 $n\to\infty$，即得对所有 $f\in\mathcal H_1$，$\|T(f)\|_2\le c\|f\|_1$。证毕。

对 Fourier 变换的情形，取 $\mathcal H_1=\mathcal H_2=L^2(\mathbb R^d)$（赋予 $L^2$ 范数）、$S=\mathcal S(\mathbb R^d)$，并令 $T_0=\mathcal F_0$ 为定义在 Schwartz 类上的 Fourier 变换。$L^2(\mathbb R^d)$ 上的 Fourier 变换按定义就是引理 1.3 保证存在的 $\mathcal F_0$ 的唯一（有界）延拓。因此，若 $f\in L^2(\mathbb R^d)$，且 $\{f_n\}$ 是 $\mathcal S(\mathbb R^d)$ 中任意一个收敛到 $f$ 的数列，即 $n\to\infty$ 时 $\|f-f_n\|_{L^2(\mathbb R^d)}\to0$，则定义 $f$ 的 Fourier 变换为
$$
\tag{4}
\mathcal F(f)=\lim_{n\to\infty}\mathcal F_0(f_n),
$$
这里极限按 $L^2$ 意义取。由引理证明中的论证可知，在本例中延拓 $\mathcal F$ 继续满足恒等式 (3)：只要 $f\in L^2(\mathbb R^d)$，就有 $\|\mathcal F(f)\|_{L^2(\mathbb R^d)}=\|f\|_{L^2(\mathbb R^d)}$。

$\mathcal F$ 在 $L^2$ 上可逆（因而是酉映射）也可由它在 $\mathcal S(\mathbb R^d)$ 上具有相应性质推出。回忆在 Schwartz 类上，$\mathcal F_0^{-1}$ 由公式 (2) 给出，即
$$\mathcal F_0^{-1}(g)(x)=\int_{\mathbb R^d}g(\xi)e^{2\pi i x\cdot\xi}\,d\xi,$$
且同样满足 $\|\mathcal F_0^{-1}(g)\|_{L^2}=\|g\|_{L^2}$。因此，仿照上述方法，可通过极限过程将 $\mathcal F_0^{-1}$ 延拓到 $L^2(\mathbb R^d)$。给定 $f\in L^2(\mathbb R^d)$，取 Schwartz 类中的数列 $\{f_n\}$，使得 $\|f-f_n\|_{L^2}\to0$。由于
$$f_n=\mathcal F_0^{-1}\mathcal F_0(f_n)=\mathcal F_0\mathcal F_0^{-1}(f_n),$$
令 $n\to\infty$，得到
$$f=\mathcal F^{-1}\mathcal F(f)=\mathcal F\mathcal F^{-1}(f),$$
故 $\mathcal F$ 可逆。这就完成了定理 1.1 的证明。

下面作几点说明。

(i) 若 $f$ 同时属于 $L^1(\mathbb R^d)$ 和 $L^2(\mathbb R^d)$，两种 Fourier 变换定义是否相同？也就是说，由定理 1.1 的极限过程定义的 $\mathcal F(f)$，是否等于由收敛积分 (1) 定义的 $\widehat f$？为证实这一点，回忆存在 Schwartz 类中的数列 $\{f_n\}$，使 $f_n$ 同时在 $L^1$ 范数和 $L^2$ 范数下收敛到 $f$。由于 $\mathcal F_0(f_n)=\widehat f_n$，令 $n\to\infty$ 即得所需结论。事实上，$\mathcal F_0(f_n)$ 在 $L^2$ 范数下收敛到 $\mathcal F(f)$，所以它有一个子列几乎处处收敛到 $\mathcal F(f)$（见第二章推论 2.3 中关于 $L^1$ 的类似结论）。此外，
$$\sup_{\xi\in\mathbb R^d}|\widehat f_n(\xi)-\widehat f(\xi)|\le\|f_n-f\|_{L^1(\mathbb R^d)},$$
所以 $\widehat f_n$ 处处收敛到 $\widehat f$，断言得证。

(ii) 定理给出的 $L^2$ 上 Fourier 变换定义颇为抽象。根据刚才的结论，还可以将它较具体地定义如下：若 $f\in L^2(\mathbb R^d)$，则
$$\widehat f(\xi)=\lim_{R\to\infty}\int_{|x|\le R}f(x)e^{-2\pi i x\cdot\xi}\,dx,$$
其中极限按 $L^2$ 范数取。事实上，若 $\chi_R$ 是球 $\{x\in\mathbb R^d:|x|\le R\}$ 的示性函数，则对每个 $R$，函数 $f\chi_R$ 同时属于 $L^1$ 和 $L^2$，且 $f\chi_R\to f$ 在 $L^2$ 范数下成立。

(iii) 上述几种 Fourier 变换定义相同，因此下文可以选用 $\widehat f$ 作为 Fourier 变换的首选记号。我们采用这一记法。

<sup>1</sup>回忆 $x^\alpha=x_1^{\alpha_1}x_2^{\alpha_2}\cdots x_d^{\alpha_d}$，且 $\left(\frac\partial{\partial x}\right)^\beta=\left(\frac\partial{\partial x_1}\right)^{\beta_1}\cdots\left(\frac\partial{\partial x_d}\right)^{\beta_d}$，其中 $\alpha=(\alpha_1,\ldots,\alpha_d)$、$\beta=(\beta_1,\ldots,\beta_d)$，且各 $\alpha_j,\beta_j$ 为正整数。$\alpha$ 的阶记为 $|\alpha|$，定义为 $\alpha_1+\cdots+\alpha_d$。
