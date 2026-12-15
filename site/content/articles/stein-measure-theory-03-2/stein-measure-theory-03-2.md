---
title: Real Analysis 第三章 2 良核与恒等逼近
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 13
---

# 3 微分与积分

## 2 良核与恒等逼近

现在研究以卷积形式给出的函数平均值。<sup>2</sup>其表达式为$$(f*K_\delta)(x)=\int_{\mathbb{R}^d}f(x-y)K_\delta(y)\,dy.$$这里固定一个一般的可积函数 $f$，而 $K_\delta$ 在一个特定函数族中变化；这类函数称为核。此类表达式出现在许多问题中（例如上一章 Fourier 反演定理），在第一册中也已讨论过。最初我们称这些函数为“良核”：对 $\delta>0$，它们可积并满足以下条件：

- (i) $$\int_{\mathbb{R}^d}K_\delta(x)\,dx=1.$$
- (ii) $$\int_{\mathbb{R}^d}|K_\delta(x)|\,dx\le A.$$
- (iii) 对每个 $\eta>0$，$$\int_{|x|\ge\eta}|K_\delta(x)|\,dx\longrightarrow0 \qquad\text{当 }\delta\to0.$$这里 $A$ 是与 $\delta$ 无关的常数。

这些核的主要用途是：若 $f$ 有界，则在 $f$ 的每个连续点上，当 $\delta\to0$ 时都有 $(f*K_\delta)(x)\to f(x)$。若要将这一结论推广到 $f$ 的 Lebesgue 集中的所有点，就需要对核 $K_\delta$ 作更强假设。为反映这一差别，我们将得到的较窄核类称为**恒等逼近**。仍假设 $K_\delta$ 可积且满足条件 (i)，但将 (ii)、(iii) 替换为：

- (ii′) 对所有 $\delta>0$，$|K_\delta(x)|\le A\delta^{-d}$；
- (iii′) 对所有 $\delta>0$ 及 $x\in\mathbb{R}^d$，$|K_\delta(x)|\le A\delta/|x|^{d+1}$。<sup>3</sup>

这些要求更强，并且推出良核定义中的条件。先证明 (ii)。由第二章推论 1.10 后的第二个例子，$$\int_{|x|\ge\epsilon}\frac{dx}{|x|^{d+1}}\le\frac C\epsilon \qquad\text{对某个 }C>0\text{ 以及所有 }\epsilon>0.\quad (5)$$当 $|x|<\delta$ 时使用 (ii′)，当 $|x|\ge\delta$ 时使用 (iii′)，可得

$$

\begin{aligned}
\int_{\mathbb{R}^d}|K_\delta(x)|\,dx
&=\int_{|x|<\delta}|K_\delta(x)|\,dx
+\int_{|x|\ge\delta}|K_\delta(x)|\,dx\\
&\le A\int_{|x|<\delta}\frac{dx}{\delta^d}
+A\delta\int_{|x|\ge\delta}\frac{dx}{|x|^{d+1}}\\
&\le A'+A''<\infty.
\end{aligned}
$$

最后，良核定义中的第三个条件也成立，因为再次应用式 (5)，得到$$\int_{|x|\ge\eta}|K_\delta(x)|\,dx \le A\delta\int_{|x|\ge\eta}\frac{dx}{|x|^{d+1}} \le\frac{A'\delta}{\eta},$$而当 $\delta\to0$ 时，最后一项趋于零。

“恒等逼近”这一名称来自如下事实：当 $\delta\to0$ 时，映射 $f\mapsto f*K_\delta$ 在多种意义下收敛到恒等映射 $f\mapsto f$，下文将看到这一点。该名称还与以下启发性图像有关。图 2 表示一个典型恒等逼近：对每个 $\delta>0$，核支集包含在 $|x|<\delta$ 中，高度为 $1/(2\delta)$。当 $\delta\to0$ 时，这族核趋于原点处的所谓单位质量，或 Dirac $\delta$“函数”。

![恒等逼近的典型图像](images/第三章-图2.png)

图 2：恒等逼近。

后者的启发式定义是$$\mathcal D(x)= \begin{cases} \infty,&x=0,\\ 0,&x\ne0, \end{cases} \qquad \int\mathcal D(x)\,dx=1.$$由于每个 $K_\delta$ 的积分都是 1，可以宽泛地说$$K_\delta\to\mathcal D\qquad\text{当 }\delta\to0.$$若将卷积 $f*\mathcal D$ 看作 $\int f(x-y)\mathcal D(y)\,dy$，则乘积 $f(x-y)\mathcal D(y)$ 除 $y=0$ 外处处为零，而 $\mathcal D$ 的质量集中在 $y=0$，因此直观上可以预期$$(f*\mathcal D)(x)=f(x).$$于是 $f*\mathcal D=f$，$\mathcal D$ 在卷积中扮演恒等元的角色。需要指出，这一讨论可通过 Lebesgue–Stieltjes 测度（第六章将讨论）或“广义函数”（即分布，留待第四册研究）严格化，并赋予 $\mathcal D$ 精确定义。

下面给出恒等逼近的一系列例子。

**例 1**：设 $\varphi$ 是 $\mathbb{R}^d$ 上非负有界函数，支集包含在单位球 $|x|\le1$ 中，且满足$$\int_{\mathbb{R}^d}\varphi=1.$$令 $K_\delta(x)=\delta^{-d}\varphi(\delta^{-1}x)$，则函数族 $\{K_\delta\}_{\delta>0}$ 是恒等逼近。验证过程很简单，留给读者。

下面两个例子是重要的特殊情形。

**例 2**：上半平面的 Poisson 核为$$\mathcal P_y(x)=\frac1\pi\frac{y}{x^2+y^2}, \qquad x\in\mathbb{R},$$此时参数为 $\delta=y>0$。

**例 3**：$\mathbb{R}^d$ 上的热核定义为$$\mathcal H_t(x)=\frac1{(4\pi t)^{d/2}}e^{-|x|^2/(4t)}.$$此处 $t>0$，且 $\delta=t^{1/2}$。原书接着说，或者也可取 $\delta=4\pi t$，使记号与第二章中的具体用法一致。这里后一个 $\delta$ 是第二章 Gaussian 核的时间尺度参数；本节 (ii′)、(iii′) 中的 $\delta$ 则是与 $t^{1/2}$ 成比例的空间尺度，使用这两条估计时不能直接混用这两种参数。

**例 4**：圆盘的 Poisson 核为$$\frac1{2\pi}P_r(x)= \begin{cases} \dfrac1{2\pi}\dfrac{1-r^2}{1-2r\cos x+r^2},&|x|\le\pi,\\ 0,&|x|>\pi. \end{cases}$$这里 $0<r<1$，且 $\delta=1-r$。

**例 5**：Fejér 核定义为$$\frac1{2\pi}F_N(x)= \begin{cases} \dfrac1{2\pi N}\dfrac{\sin^2(Nx/2)}{\sin^2(x/2)},&|x|\le\pi,\\ 0,&|x|>\pi, \end{cases}$$其中 $\delta=1/N$。

注意，例 2 至例 5 都已在第一册中出现。

现在给出关于恒等逼近的一般结果，它强调了 Lebesgue 集的作用。

**定理 2.1**：若 $\{K_\delta\}_{\delta>0}$ 是恒等逼近，且 $f$ 在 $\mathbb{R}^d$ 上可积，则对 $f$ 的 Lebesgue 集中的每个 $x$，$$(f*K_\delta)(x)\longrightarrow f(x)\qquad\text{当 }\delta\to0\text{ 时}.$$特别地，此极限对几乎所有 $x$ 都成立。

由于每个核 $K_\delta$ 的积分等于 1，可以写成$$(f*K_\delta)(x)-f(x) =\int[f(x-y)-f(x)]K_\delta(y)\,dy.$$因此$$|(f*K_\delta)(x)-f(x)| \le\int|f(x-y)-f(x)|\,|K_\delta(y)|\,dy.$$只需证明当 $\delta\to0$ 时右侧趋于零。下面的引理给出证明所需的简单结论。

**引理 2.2**：设 $f$ 在 $\mathbb{R}^d$ 上可积，且 $x$ 属于 $f$ 的 Lebesgue 集。令$$\mathcal A(r)=\frac1{r^d}\int_{|y|\le r}|f(x-y)-f(x)|\,dy,\qquad r>0.$$则 $\mathcal A(r)$ 是 $r>0$ 上的连续函数，并且$$\mathcal A(r)\longrightarrow0\qquad\text{当 }r\to0\text{ 时}.$$此外，$\mathcal A(r)$ 有界，即存在 $M>0$，使得对所有 $r>0$ 都有 $\mathcal A(r)\le M$。

*证明*：$\mathcal A(r)$ 的连续性可由第二章命题 1.12 的积分绝对连续性推出。由于 $x$ 属于 $f$ 的 Lebesgue 集，且半径为 $r$ 的球测度为 $v_dr^d$，可知 $r\to0$ 时 $\mathcal A(r)\to0$。这与 $\mathcal A(r)$ 在 $0<r\le1$ 上的连续性一起说明它在 $0<r\le1$ 上有界。

为证明 $r>1$ 时 $\mathcal A(r)$ 有界，注意到

$$

\begin{aligned}
\mathcal A(r)
&\le\frac1{r^d}\int_{|y|\le r}|f(x-y)|\,dy
+\frac1{r^d}\int_{|y|\le r}|f(x)|\,dy\\
&\le r^{-d}\|f\|_{L^1(\mathbb{R}^d)}+v_d|f(x)|.
\end{aligned}
$$

引理得证。$\square$

现在回到定理的证明。关键是将 $\mathbb{R}^d$ 上的积分按环带分解：

$$

\begin{aligned}
\int_{\mathbb{R}^d}|f(x-y)-f(x)|\,|K_\delta(y)|\,dy
&=\int_{|y|\le\delta}|f(x-y)-f(x)|\,|K_\delta(y)|\,dy\\
&\quad+\sum_{k=0}^{\infty}
\int_{2^k\delta<|y|\le2^{k+1}\delta}
|f(x-y)-f(x)|\,|K_\delta(y)|\,dy.
\end{aligned}
$$

对第一项，利用恒等逼近的条件 (ii′)，得到$$\int_{|y|\le\delta}|f(x-y)-f(x)|\,|K_\delta(y)|\,dy \le\frac c{\delta^d}\int_{|y|\le\delta}|f(x-y)-f(x)|\,dy \le c\mathcal A(\delta).$$和中的每一项类似估计，但改用恒等逼近的条件 (iii′)：

$$

\begin{aligned}
&\int_{2^k\delta<|y|\le2^{k+1}\delta}
|f(x-y)-f(x)|\,|K_\delta(y)|\,dy\\
&\quad\le\frac{c\delta}{(2^k\delta)^{d+1}}
\int_{|y|\le2^{k+1}\delta}|f(x-y)-f(x)|\,dy\\
&\quad\le\frac{c'}{2^k(2^{k+1}\delta)^d}
\int_{|y|\le2^{k+1}\delta}|f(x-y)-f(x)|\,dy\\
&\quad\le c'2^{-k}\mathcal A(2^{k+1}\delta).
\end{aligned}
$$

合并这些估计可得$$|(f*K_\delta)(x)-f(x)| \le c\mathcal A(\delta)+c'\sum_{k=0}^{\infty}2^{-k}\mathcal A(2^{k+1}\delta).$$给定 $\epsilon>0$，先取 $N$ 充分大，使得 $\sum_{k\ge N}2^{-k}<\epsilon$。再令 $\delta$ 充分小，由引理可使$$\mathcal A(2^k\delta)<\epsilon/N\qquad\text{对 }k=0,1,\ldots,N-1.$$这里原书的指标写作 $2^k\delta$，而上一估计涉及 $\mathcal A(2^{k+1}\delta)$；将上述有限条件同时取到 $k=N$，便也控制了最后一项。由于 $\mathcal A(r)\to0$，这不影响 $\delta$ 的选取。又因 $\mathcal A(r)$ 有界，便得到$$|(f*K_\delta)(x)-f(x)|\le C\epsilon$$对所有充分小的 $\delta$ 成立，定理得证。$\square$

除逐点收敛外，用恒等逼近作卷积还可得到 $L^1$ 范数收敛。

**定理 2.3**：设 $f$ 在 $\mathbb{R}^d$ 上可积，且 $\{K_\delta\}_{\delta>0}$ 是恒等逼近。则对每个 $\delta>0$，卷积$$(f*K_\delta)(x)=\int_{\mathbb{R}^d}f(x-y)K_\delta(y)\,dy$$可积，并且$$\|(f*K_\delta)-f\|_{L^1(\mathbb{R}^d)}\longrightarrow0\qquad\text{当 }\delta\to0\text{ 时}.$$

证明只是将第二章第 4* 节中 $K_\delta(x)=\delta^{-d/2}e^{-\pi|x|^2/\delta}$ 的特殊情形的论证推广到一般情形，故略去。$\square$

<sup>2</sup> 关于卷积的一些基本性质见上一章练习 21。

<sup>3</sup> 有时将条件 (iii′) 替换为 $|K_\delta(x)|\le A\delta^\epsilon/|x|^{d+\epsilon}$，其中固定 $\epsilon>0$。不过，在多数情形下取 $\epsilon=1$ 就足够。
