---
title: Honor PDE 课程讲义 - 3.2.5–3.2.7 基本解、Duhamel 原理与傅里叶变换注记
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 5
---

# 3.2.5–3.2.7 基本解、Duhamel 原理与傅里叶变换注记

## 3.2.5 理解基本解

全空间 $\mathbb R$ 上热方程的解可以写成$$u(t,x)=\int G_t(x-y)\varphi(y)\,dy。$$令 $\Gamma(t,x;s,y)=G_{t-s}(x-y)$。对固定的 $(s,y)$，$\Gamma(\cdot,\cdot;s,y)$ 满足$$
\begin{cases}
\partial_t\Gamma-\Delta\Gamma=0,&t>s,\ x\in\mathbb R,\\
\lim_{t\downarrow s}\Gamma(t,x;s,y)=\delta(x-y)。
\end{cases}
$$

可以把 $\Gamma(\cdot,\cdot;s,y)$ 看作在时间 $s$ 将热源放置于位置 $y$ 后得到的热方程解。$\Gamma(t,x;s,y)$ 称为基本解。

我们还可以从叠加原理理解 $\Gamma$ 的作用。如果热方程的初始条件为$$\varphi(x)=\int\delta(x-y)\varphi(y)\,dy，$$也就是带有权重 $\varphi(y)$ 的 $\delta$-函数的“线性组合”，那么解也是以相同权重对 $\Gamma$ 作线性组合：$$u(t,x)=\int\Gamma(t,x;s,y)\varphi(y)\,dy。$$可以将这里的术语与常微分方程理论中的相同术语进行比较。回忆常系数线性常微分方程$$\dot x(t)=Ax(t)$$的基本解为$$\Phi(t)=e^{At}=\sum_{n=0}^{\infty}\frac{(At)^n}{n!}，$$因此对于任意初始条件 $x_0$，解为 $\Phi(t)x_0$。

从解的显式形式还能得到一些观察。首先，对所有 $\varphi\geq0$，有$$(G_t*\varphi)(x)>0，\qquad\forall x,\ \forall t>0。$$这说明扩散具有无限传播速度：令 $\varphi(x)$ 表示粒子密度，并取 $\varphi(x)=\mathbf 1_{(-\infty,0]}(x)$；则当 $t>0$ 时，粒子会立即扩散到整条实线上。

其次，热方程对初始条件具有光滑化效应。对一般函数 $f$，其傅里叶变换 $\widehat f$ 的衰减意味着 $f$ 的可微性，因为$$D^\alpha f=\left[(2\pi i\xi)^\alpha\widehat f\right]^\vee。$$在傅里叶空间中，热方程把任意 $\widehat\varphi$ 变成$$\widehat\varphi(\xi)\longmapsto e^{-4\pi^2|\xi|^2t}\widehat\varphi(\xi)，$$只要 $t>0$，它就具有超指数衰减。换言之，热方程的解在任意正时间都变得光滑。

## 3.2.6 Duhamel 原理

考虑非齐次问题$$
\begin{cases}
\partial_tu=\Delta u+f,&t>0,\ x\in\mathbb R^d,\\
u(0,x)=\varphi(x),&x=0。
\end{cases}\tag{3.11}
$$

（原文此处写作 $x=0$，照录；这与空间变量取遍 $\mathbb R^d$ 的写法不一致，可能是原文笔误。）

同样，先考察相应的线性常微分方程组。为了求解非齐次常微分方程组$$\dot x(t)=Ax(t)+f(t)，\qquad x(0)=x_0，$$使用常数变易法（variation of constant），将候选解写成$$x(t)=\Phi(t)c(t)，\tag{3.12}$$其中 $c(t)$ 是待定函数，而 $\Phi(t)=e^{At}$ 是满足矩阵方程$$d\Phi(t)=A\Phi=\Phi A$$的基本解。（原文如此，照录；此处矩阵方程的记号可能有误。）对 (3.12) 求导，得到$$\dot x(t)=\dot\Phi(t)c(t)+\Phi(t)\dot c(t) =A\Phi(t)c(t)+\Phi(t)\dot c(t)。$$因此 $c$ 满足$$\dot c(t)=\bigl[\Phi(t)\bigr]^{-1}f(t)=\Phi(-t)f(t)。$$于是$$c(t)=\int_0^t\Phi(-s)f(s)\,ds+c(0)，$$从而$$x(t)=\Phi(t)x_0+\Phi(t)\int_0^t\Phi(-s)f(s)\,ds =\Phi(t)x_0+\int_0^t\Phi(t-s)f(s)\,ds。$$也就是说，最终解是所有时刻 $s$ 的非齐次项 $f(s)$ 所产生的影响之和，其中时刻 $s$ 的源演化了 $t-s$ 的时间。这种解的形式对更一般的线性系统仍成立，称为 Duhamel 原理（Duhamel’s principle）。

对于 (3.11)，有如下结果。

**定理 3.9**：设 $f\in C^{1,2}((0,\infty)\times\mathbb R^d)\cap C_c([0,\infty)\times\mathbb R^d)$，且 $\varphi\in C_c(\mathbb R^d)$。则$$
\begin{aligned}
u(t,x)
&=\int_{\mathbb R^d}\Gamma(t,x;0,y)\varphi(y)\,dy\\
&\quad+\int_0^t\int_{\mathbb R^d}\Gamma(t,x;s,y)f(s,y)\,dy\,ds
\in C^{1,2}((0,\infty)\times\mathbb R^d)，
\end{aligned}
$$

是 (3.11) 的解，并且$$\lim_{(t,x)\to(0,x^0)}u(t,x)=0，\qquad\forall x^0\in\mathbb R^d。$$（原文此处将极限写为 $0$；这与命题允许一般初值 $\varphi$ 的表述不一致，照录。）

**证明**：不妨设 $\varphi=0$。由于 $\Gamma(t,x;s,y)=G_{t-s}(x-y)$，作变量代换 $s\mapsto t-s$、$y\mapsto x-y$，可写成$$u(t,x)=\int_0^t\int_{\mathbb R^d}G_s(y)f(t-s,x-y)\,ds\,dy。$$因此可以把 $\partial_t$ 和 $\partial_{x_ix_j}$ 移到积分号下，故 $u\in C^{1,2}((0,\infty)\times\mathbb R^d)$。

有$$
\begin{aligned}
\partial_tu-\Delta u
&=\int_{\mathbb R^d}G_t(y)f(0,x-y)\,dy\\
&\quad+\int_0^t\int_{\mathbb R^d}G_s(y)(\partial_t-\Delta_x)f(t-s,x-y)\,ds\,dy\\
&=K+\int_\varepsilon^t\int_{\mathbb R^d}G_s(y)(\partial_t-\Delta_x)f(t-s,x-y)\,ds\,dy\\
&\quad+\int_0^\varepsilon\int_{\mathbb R^d}G_s(y)(\partial_t-\Delta_x)f(t-s,x-y)\,ds\,dy\\
&=K+I_1+I_2，
\end{aligned}
$$

其中将第二项的积分区间在 $\varepsilon$ 处分开。对于 $I_2$，有$$|I_2|\leq\varepsilon\left(\|\partial_tf\|_{L^\infty}+\|D^2f\|_{L^\infty}\right)\leq C\varepsilon。$$对于 $I_1$，分部积分得到$$
\begin{aligned}
I_1
&=\int_\varepsilon^t\int_{\mathbb R^d}G_s(y)(-\partial_s-\Delta_y)f(t-s,x-y)\,ds\,dy\\
&=\int_\varepsilon^t\int_{\mathbb R^d}[\partial_sG_s(y)-\Delta_yG_s(y)]f(t-s,x-y)\,ds\,dy\\
&\quad-K+\int_{\mathbb R^d}G_\varepsilon(y)f(t-\varepsilon,x-y)\,dy。
\end{aligned}
$$

第一项为零，因为 $G_s(y)$ 在 $s>0$ 时满足热方程。最后一项可以写成 $(G_\varepsilon*f(t-\varepsilon,\cdot))(x)$，并且$$
\begin{aligned}
\|G_\varepsilon*f(t,\cdot)-f(t,\cdot)\|_{L^\infty}&\longrightarrow0，\\
\|G_\varepsilon*f(t-\varepsilon,\cdot)-G_\varepsilon*f(t,\cdot)\|_{L^\infty}
&\leq\|f(t-\varepsilon,\cdot)-f(t,\cdot)\|_{L^\infty}\|G_\varepsilon\|_{L^1}\\
&\longrightarrow0，\qquad\varepsilon\downarrow0。
\end{aligned}
$$

这里，第一行来自 $\{G_\varepsilon\}$ 是逼近恒等元，第二行来自 Young 不等式，最后的极限来自 $f$ 是具有紧支集的连续函数。因此$$\lim_{\varepsilon\to0}(G_\varepsilon*f(t-\varepsilon,\cdot))(x)=f(t,x)，$$这个收敛关于 $x$ 一致，并且对 $t>0$、$x\in\mathbb R^d$ 有 $\partial_tu=\Delta u+f$。

最后，$$\|u(t,\cdot)\|_{L^\infty}\leq t\|f\|_{L^\infty}\longrightarrow0，$$因此初始条件得到满足。 $\square$

下面粗略表述 Duhamel 原理。

**定理 3.10**：设 $x(t)=\Phi(t)x_0$ 是方程$$x'(t)=Ax(t)，\qquad x(0)=x_0$$的解，其中 $\Phi(t)$ 和 $A$ 是线性算子。则$$x(t)=\Phi(t)x_0+\int_0^t\Phi(t-s)f(s)\,ds\tag{3.13}$$是非齐次方程$$x'(t)=Ax(t)+f(t)，\qquad t>0$$的解。

**证明**：令 $x(t)$ 由 (3.13) 定义。对 $t$ 求导，得到$$x'(t)=A\Phi(t)x_0+\Phi(0)f(t)+\int_0^t\Phi'(t-s)f(s)\,ds。$$由于 $\Phi(t)x_0$ 满足齐次方程，我们有 $\Phi(0)=\operatorname{Id}$，且$$\Phi'(t)=A\Phi(t)。$$因此$$
\begin{aligned}
x'(t)
&=A\Phi(t)x_0+f(t)+\int_0^tA\Phi(t-s)f(s)\,ds\\
&=A\Phi(t)x_0+f(t)+A\int_0^t\Phi(t-s)f(s)\,ds\\
&=Ax(t)+f(t)，
\end{aligned}
$$

所需结论得证。 $\square$

我们也可以在傅里叶空间中应用 Duhamel 原理。仍假设 $\varphi=0$。令 $\widehat u(t,\xi)=[Fu(t,\cdot)](\xi)$，$\widehat f(t,\xi)=[Ff(t,\cdot)](\xi)$。则 $\widehat u$ 满足$$\partial_t\widehat u(t,\xi)=-4\pi^2|\xi|^2t\cdot\widehat u(t,\xi)+\widehat f(t,\xi)，\qquad\widehat u(t,0)=0。$$（原文此式照录；结合下式，原文中的 $t$ 及初值下标位置可能有误。）

于是$$\widehat u(t,\xi)=\int_0^te^{-4\pi^2|\xi|^2(t-s)}\widehat f(s,\xi)\,ds，$$所以$$u(t,x)=\int_0^t[G_{t-s}*f(s,\cdot)](x)\,ds。$$令$$
\Gamma(t,x;s,y)=
\begin{cases}
G_{t-s}(y-x),&t>s,\\
0,&t\leq s。
\end{cases}
$$

则 $\Gamma(\cdot,\cdot;s,y)$ 满足$$
\begin{cases}
(\partial_t-\Delta)\Gamma=\delta(t-s,x-y),\\
\Gamma(0,\cdot;x,y)=0。
\end{cases}
$$

并且 $u(t,x)=\int_0^\infty ds\int_{\mathbb R^d}dy\,\Gamma(t,x;s,y)f(s,y)$ 满足$$
\begin{aligned}
(\partial_t-\Delta)u(t,x)
&=\int_0^\infty ds\int_{\mathbb R^d}dy\,[(\partial_t-\Delta)\Gamma](t,x;s,y)f(s,y)\\
&=\int_0^\infty ds\int_{\mathbb R^d}dy\,\delta(t-s,x-y)f(s,y)=f(t,x)。
\end{aligned}
$$

关于 Duhamel 原理的更多内容，读者可以参见 [1, 第 2.3.1.c 页]。

## 3.2.7 傅里叶变换注记

本节概述涉及广义函数的傅里叶变换理论。

傅里叶变换首先对函数定义。$g\in L^1(\mathbb R)$ 的傅里叶变换定义为$$(Fg)(\xi):=\int e^{i\xi x}g(x)\,dx。\tag{3.14}$$在 (3.14) 中要求 $g\in L^1(\mathbb R)$，是为了保证积分有定义。

一般来说，需要决定在傅里叶变换的定义中把常数和正负号放在哪里。例如，调和分析中更常见的定义是$$(Fg)(\xi)=\frac1{\sqrt{2\pi}}\int e^{-i\xi x}g(x)\,dx， \qquad\text{或}\qquad (Fg)(\xi)=\int e^{-2\pi i\xi x}g(x)\,dx。$$但 (3.14) 与概率论中使用的特征函数形式一致，因此我们仍采用 (3.14)。

逆傅里叶变换可以定义为$$(F^{-1}h)(x):=\frac1{2\pi}\int e^{-i\xi x}h(\xi)\,d\xi。\tag{3.15}$$注意，与 $F$ 类似，$F^{-1}$ 的自然定义域也是 $L^1(\mathbb R)$ 中的函数。然而，如果 $g\in L^1(\mathbb R)$，一般只能得到 $Fg\in L^\infty(\mathbb R)$，所以 $F^{-1}$ 并不是一个真正的“逆”（不过适当推广之后它会成为逆）。当 $Fg\in L^1(\mathbb R)$ 时，映射 $F^{-1}$ 确实把 $Fg$ 送回 $g$。这里，(3.15) 中 $F^{-1}$ 的形式取决于我们在 (3.14) 中对 $F$ 的定义方式。

**命题 3.11**：如果 $g\in L^1(\mathbb R)$ 且 $Fg\in L^1(\mathbb R)$，则 $(F^{-1}\circ F)g=g$。

证明通常涉及一些积分技巧，可以在大多数介绍傅里叶变换的分析/PDE 教科书中找到。这里略去证明，因为对我们而言最重要的是知道傅里叶变换至少在某种意义下确实有逆。

下一个问题是：我们需要为 $L^1$ 函数之外的对象（例如概率测度）定义傅里叶变换。可以说概率测度类似于 $L^1$ 函数，但下面会看到，甚至可以为无界函数/测度定义傅里叶变换。关键是“Schwartz 空间”（Schwartz space）及其对偶空间“温和分布”（tempered distribution）。

Schwartz 空间包含在无穷远处快速衰减的光滑函数；更精确地说，$$\mathcal S=\left\{g\in C^\infty(\mathbb R):\lim_{|x|\to\infty}|x|^k\left|g^{(m)}(x)\right|=0，\ \forall k,m\geq0\right\}。$$ $\mathcal S$ 中的函数称为 Schwartz 函数（Schwartz functions）。我们可以谈论 $\mathcal S$ 中的收敛：若对每个 $k,m\geq0$，都有 $\sup_x|x|^k\left|g_n^{(m)}(x)-g^{(m)}(x)\right|\longrightarrow0$，则称 $g_n\to g$ 于 $\mathcal S$ 中收敛。这种收敛也可以由度量$$d(f,g)=\sum_{k,m=0}^{\infty}\frac{|f-g|_{k,m}\wedge1}{2^{m+k}}，\qquad |h|_{k,m}:=\sup_x|x|^k|h^{(m)}(x)|$$刻画。

傅里叶变换的一个优点是，它把微分 $\partial_x^k$ 变成乘法 $(-i\xi)^k$，反之亦然。

**命题 3.12**：设 $g\in\mathcal S$。对 $k\geq1$，有$$(Fg^{(k)})(\xi)=(-i\xi)^k(Fg)(\xi)，\qquad F((-ix)^kg)=(Fg)^{(k)}。$$因此 Schwartz 空间 $\mathcal S$ 在 $F$ 下不变。由命题 3.11，$F$ 是 $\mathcal S$ 上的双射。

**命题 3.13**：傅里叶变换 $F:\mathcal S\to\mathcal S$ 是双射。

另一个显然事实是 $F$ 具有线性性：$F(f+g)=Ff+Fg$。自然地，我们考虑 $F$ 在 $\mathcal S$ 的对偶空间（称为温和分布）上的作用，其定义为$$
\begin{aligned}
\mathcal S'
&=\{\text{$\mathcal S$ 上的连续线性泛函}\}\\
&=\{\ell\text{ 线性}:\mathcal S\to\mathbb R,\ |\ell(g)|\leq C_{m,k}|g|_{k,m},\ \forall k,m\geq0\}。
\end{aligned}
$$

$\mathcal S'$ 包含所有概率测度 $\mu$，将其识别为线性泛函$$\ell_\mu(g):=\int g(x)\,d\mu(x)。$$它也包含 $\mathcal S$ 本身，具体地，将 $h\in\mathcal S$ 识别为由 $L^2$ 内积定义的线性泛函$$\ell_h(g):=\int g(x)h(x)\,dx，\qquad h\in\mathcal S。$$通过对偶性，可以在 $\mathcal S'$ 上定义傅里叶变换：$$(F\ell)(g):=\ell(Fg)。$$例如，若 $\mu$ 是 $\mathbb R$ 上的概率测度，则由富比尼定理，$$
\begin{aligned}
(F\mu)(g)=\mu(Fg)
&=\int\left[\int e^{i\xi x}\,dx\right]d\mu(\xi)\\
&=\int\left[\int e^{i\xi x}\,d\mu(\xi)\right]g(x)\,dx\\
&=\int\varphi_\mu(x)g(x)\,dx，\qquad\forall g\in\mathcal S，
\end{aligned}
$$

（原文第一行内层积分未含 $g(x)$，与下一行不一致，此处保留原式。）

其中 $\varphi_\mu$ 是 $\mu$ 的特征函数。因此，当把 $\mu$ 看作 $\mathcal S'$ 的元素时，特征函数 $\varphi_\mu$ 就是 $F(\mu)$。由于 $F:\mathcal S\to\mathcal S$ 是双射，它在 $\mathcal S'$ 上也是双射。因此，一个概率测度由其特征函数唯一确定。
