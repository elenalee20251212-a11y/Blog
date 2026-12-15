---
title: Real Analysis 第二章 4* Fourier 反演公式
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 10
---

# 2 积分理论

## 4* Fourier 反演公式

Fourier 变换的反演问题实质上涵盖了 Fourier 分析最初所要解决的问题。它要为函数 $f$ 建立关于其 Fourier 变换 $\widehat f$ 的反演公式，即$$\widehat f(\xi)=\int_{\mathbb{R}^d}f(x)e^{-2\pi i x\cdot\xi}\,dx,\quad (14)$$以及$$f(x)=\int_{\mathbb{R}^d}\widehat f(\xi)e^{2\pi i x\cdot\xi}\,d\xi.\quad (15)$$第一册中我们已在初步情形遇到这一问题，当时 $f$ 和 $\widehat f$ 都连续，且在无穷远处快速（或适度）衰减。第二册从复分析的角度考察过一维情形。Fourier 反演最优美、最有用的表述基于 $L^2$ 理论，在最一般的形式下则用分布的语言给出。我们以后会系统研究这些内容。<sup>4</sup>不过，暂且考察现阶段已有的知识对这一问题能说明什么，仍然很有启发。下面给出一种适用于 $L^1$ 的反演公式变体，它既简单，又能处理许多情况。

首先要了解任意 $L^1(\mathbb{R}^d)$ 函数的 Fourier 变换有哪些性质。

**命题 4.1**：设 $f\in L^1(\mathbb{R}^d)$。由式 (14) 定义的 $\widehat f$ 在 $\mathbb{R}^d$ 上连续且有界。

事实上，由于 $|f(x)e^{-2\pi i x\cdot\xi}|=|f(x)|$，表示 $\widehat f$ 的积分对每个 $\xi$ 都收敛，并且 $\sup_{\xi\in\mathbb{R}^d}|\widehat f(\xi)|\le\int_{\mathbb{R}^d}|f(x)|\,dx=\|f\|$。为验证连续性，注意对每个 $x$，当 $\xi\to\xi_0$ 时，$f(x)e^{-2\pi i x\cdot\xi}\to f(x)e^{-2\pi i x\cdot\xi_0}$，其中 $\xi_0\in\mathbb{R}^d$ 任意。因此由控制收敛定理，$\widehat f(\xi)\to\widehat f(\xi_0)$。

关于 $\widehat f$，实际上还可以进一步断言：当 $|\xi|\to\infty$ 时 $\widehat f(\xi)\to0$；但对 $\widehat f$ 在无穷远处的衰减速度，几乎不能再作更多断言。（见练习 22 和 25。）因此，一般的 $f\in L^1(\mathbb{R}^d)$ 未必有 $\widehat f\in L^1(\mathbb{R}^d)$，预期公式 (15) 也就成了问题。下面的定理避开这一困难，并且在许多场合仍然有用。

**定理 4.2**：设 $f\in L^1(\mathbb{R}^d)$，并且还假设 $\widehat f\in L^1(\mathbb{R}^d)$。则反演公式 (15) 对几乎所有 $x$ 成立。

Fourier 变换在 $L^1$ 上的唯一性立即是它的推论。

**推论 4.3**：若对所有 $\xi$ 都有 $\widehat f(\xi)=0$，则 $f=0$ 几乎处处。

证明该定理只需将第一册第 5 章中针对 Schwartz 函数所作的论证调整到当前情形。先给出“乘法公式”。

**引理 4.4**：若 $f,g\in L^1(\mathbb{R}^d)$，则$$\int_{\mathbb{R}^d}\widehat f(\xi)g(\xi)\,d\xi =\int_{\mathbb{R}^d}f(y)\widehat g(y)\,dy.$$

注意，由前一命题，两边积分都收敛。考虑定义在 $(\xi,y)\in\mathbb{R}^d\times\mathbb{R}^d=\mathbb{R}^{2d}$ 上的函数 $F(\xi,y)=g(\xi)f(y)e^{-2\pi i\xi\cdot y}$。由推论 3.7，$F$ 在 $\mathbb{R}^{2d}$ 上可测。先应用 Fubini 定理，得到$$\int_{\mathbb{R}^d}\int_{\mathbb{R}^d}|F(\xi,y)|\,d\xi\,dy =\int_{\mathbb{R}^d}|g(\xi)|\,d\xi\int_{\mathbb{R}^d}|f(y)|\,dy<\infty.$$接着将 $\int_{\mathbb{R}^d}\int_{\mathbb{R}^d}F(\xi,y)\,d\xi\,dy$ 写作 $\int_{\mathbb{R}^d}\left(\int_{\mathbb{R}^d}F(\xi,y)\,d\xi\right)dy$ 来计算，便得到所需等式的右侧。以相反顺序计算该二重积分，则得到等式左侧，引理得证。原书此处将“左侧”和“右侧”写反；先对 $\xi$ 积分得到的是 $\int f(y)\widehat g(y)\,dy$。

接着考虑调制 Gaussian 函数 $g(\xi)=e^{-\pi\delta|\xi|^2}e^{2\pi i x\cdot\xi}$，暂时固定 $\delta>0$ 和 $x\in\mathbb{R}^d$。通过初等计算<sup>5</sup>可得$$\widehat g(y)=\int_{\mathbb{R}^d}e^{-\pi\delta|\xi|^2}e^{2\pi i(x-y)\cdot\xi}\,d\xi =\delta^{-d/2}e^{-\pi|x-y|^2/\delta}.$$将其简记为 $K_\delta(x-y)$。我们认出 $K_\delta$ 是一个“良核”，满足：

- (i) $\displaystyle\int_{\mathbb{R}^d}K_\delta(y)\,dy=1$；
- (ii) 对每个 $\eta>0$，当 $\delta\to0$ 时，$\displaystyle\int_{|y|>\eta}K_\delta(y)\,dy\to0$。

应用上述引理得到$$\int_{\mathbb{R}^d}\widehat f(\xi)e^{-\pi\delta|\xi|^2}e^{2\pi i x\cdot\xi}\,d\xi =\int_{\mathbb{R}^d}f(y)K_\delta(x-y)\,dy.\quad (16)$$

由于 $\widehat f\in L^1(\mathbb{R}^d)$，由控制收敛定理可知，当 $\delta\to0$ 时，对每个 $x$，式 (16) 左侧收敛到 $\int_{\mathbb{R}^d}\widehat f(\xi)e^{2\pi i x\cdot\xi}\,d\xi$。对于右侧，连续两次作变量替换：$y\mapsto y+x$（平移），再令 $y\mapsto-y$（反射），并考虑相应的积分不变性（见式 (4)、(5)）。于是右侧变为 $\int_{\mathbb{R}^d}f(x-y)K_\delta(y)\,dy$。下面证明当 $\delta\to0$ 时，该函数在 $L^1$ 范数下收敛到 $f$。

事实上，由性质 (i)，差可写作$$\Delta_\delta(x) =\int_{\mathbb{R}^d}f(x-y)K_\delta(y)\,dy-f(x) =\int_{\mathbb{R}^d}\bigl(f(x-y)-f(x)\bigr)K_\delta(y)\,dy.$$因此$$|\Delta_\delta(x)|\le \int_{\mathbb{R}^d}|f(x-y)-f(x)|K_\delta(y)\,dy.$$现在可应用 Fubini 定理；推论 3.7 和命题 3.9 已保证 $f(x)$ 与 $f(x-y)$ 在 $\mathbb{R}^d\times\mathbb{R}^d$ 上可测。于是$$\|\Delta_\delta\|\le \int_{\mathbb{R}^d}\|f_y-f\|K_\delta(y)\,dy, \qquad f_y(x)=f(x-y).$$给定 $\epsilon>0$，由命题 2.5 可取充分小的 $\eta>0$，使得当 $|y|<\eta$ 时 $\|f_y-f\|<\epsilon$。于是$$\|\Delta_\delta\| \le\epsilon+\int_{|y|>\eta}\|f_y-f\|K_\delta(y)\,dy \le\epsilon+2\|f\|\int_{|y|>\eta}K_\delta(y)\,dy.$$

第一个不等式再次用了性质 (i)；第二个不等式用了 $\|f_y-f\|\le\|f_y\|+\|f\|=2\|f\|$。因此再利用性质 (ii)，当 $\delta$ 充分小时，上式右边不超过 $2\epsilon$。总之，式 (16) 右侧当 $\delta\to0$ 时在 $L^1$ 范数下收敛到 $f$。由推论 2.3，存在一个子列几乎处处收敛到 $f(x)$，定理得证。$\square$

注意，由该定理和前一命题立即可得：若 $\widehat f\in L^1$，则可以在一个零测集上修改 $f$，使其处处连续。当然，一般的 $f\in L^1(\mathbb{R}^d)$ 不可能满足这一点。

<sup>4</sup> 第五章将讨论 $L^2$ 理论，分布将在第四册中研究。

<sup>5</sup> 例如参见第一册第 6 章。
