---
title: Honor PDE 课程讲义 - 3.1 能量方法：唯一性的首次证明
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 3
---

# 3 热方程

热方程的形式为$$
\begin{cases}
\partial_tu=\Delta u,&t>0,\ x\in\Omega,\\
u(0,x)=u_0(x),&x\in\Omega,
\end{cases}
$$

此外还需要给出某种边界条件。我们借此介绍偏微分方程理论中三种基本的边界条件。在热方程的背景下，这些边界条件都有具体的物理意义。

**狄利克雷边界条件**$$u|_{\partial\Omega}=\mu$$这表示边界上的温度固定，例如边界与热浴或冰水接触的情形。

**诺伊曼边界条件**$$\left.\frac{\partial u}{\partial n}\right|_{\partial\Omega}=0$$这描述绝热情形，即没有热通量穿过边界。

**混合（Robin）边界条件**$$-k\frac{\partial u}{\partial n}=H\bigl(u(t,x)-\mu(t,x)\bigr)，\qquad x\in\Omega,\ t>0$$（原文此处写作 $x\in\Omega$，疑为原文笔误。）

从物理上看，参数 $k,H$ 应当为正：左端是穿过边界的热通量，右端是内部温度与周围温度之差。当 $k\downarrow0$ 时，这收敛到狄利克雷边界条件，此时热传递是瞬时的，内外温度相同。当 $H\downarrow0$ 时，边界处没有热通量，这就是诺伊曼边界条件。混合边界条件还可以写成更一般的形式$$\alpha u+\beta\frac{\partial u}{\partial n}=\mu，$$其中 $\alpha,\beta\in\mathbb R$。

以狄利克雷边界条件为例，给出经典解的定义。

**定义 3.1**：设 $\Omega\subset\mathbb R^d$ 是具有连续边界的域。下列偏微分方程的经典解$$
\begin{cases}
\partial_tu=\Delta u,&t>0,\ x\in\Omega,\\
u(t,x)=\mu(t,x),&t\geq0,\ x\in\partial\Omega,\\
u(0,x)=u_0(x),&x\in\Omega
\end{cases}
$$

是函数 $u\in C\bigl([0,\infty)\times\overline\Omega\bigr)\cap C^{1,2}\bigl((0,\infty)\times\Omega\bigr)$，并满足方程和边界/初始条件。

对于诺伊曼边界条件和混合边界条件，区域应具有 $C^1$ 边界，以便定义法向导数 $\partial u/\partial n$。

本节将聚焦于热方程的以下几个方面，每一项都会引出一组研究该方程的工具：

- 线性方程；
- 傅里叶变换；
- $\Delta$ 的光滑化效应；
- 最大值原理/能量方法。

## 3.1 能量方法：唯一性的首次证明

考虑热方程$$
\begin{cases}
\partial_tu=\Delta u+f,&t>0,\ x\in\Omega,\\
u(t,x)=g(x),&t>0,\ x\in\partial\Omega, \tag{3.1}\\
u(0,x)=h(x),&x\in\Omega。
\end{cases}
$$

利用线性性，我们有叠加原理（principle of superposition）。

**定理 3.1**：若 $u_i\in C([0,\infty)\times\overline\Omega)\cap C^{1,2}((0,\infty)\times\Omega)$（$i=1,2$）是 (3.1) 的经典解，对应数据为 $(f_i,g_i,h_i)$，则 $\alpha u_1+\beta u_2$ 是 (3.1) 的经典解，对应数据为 $(\alpha f_1+\beta f_2,\alpha g_1+\beta g_2,\alpha h_1+\beta h_2)$。

**证明**：这直接来自算子 $\partial_t$ 和 $\Delta$ 的线性性：$$
\begin{aligned}
\partial_t(\alpha u_1+\beta u_2)&=\alpha\partial_tu_1+\beta\partial_tu_2，\\
\Delta(\alpha u_1+\beta u_2)&=\alpha\Delta u_1+\beta\Delta u_2。
\end{aligned}
$$

$\square$

下面通过能量方法（energy method）证明热方程解的唯一性。

**定理 3.2**：设 $\Omega$ 是有界的 $C^1$-域，则 (3.1) 存在唯一的经典解。

**证明**：由定理 3.1，只需证明下列方程的唯一经典解是 $u\equiv0$：$$
\begin{cases}
\partial_tu=\Delta u, \tag{3.2}\\
u(0,x)=0,\qquad u|_{\partial\Omega}=0。
\end{cases}
$$

事实上，如果 $u_1,u_2$ 是 (3.1) 的经典解，那么 $u=u_1-u_2$ 是 (3.2) 的经典解。

令 $u\in C^{1,2}((0,\infty)\times\Omega)\cap C([0,\infty)\times\overline\Omega)$ 是 (3.2) 的解，并令$$f(t)=\int_\Omega|\nabla u|^2(t,x)\,dx。$$由于 $\Omega$ 有界，$f(t)$ 有限且定义良好。于是$$
\begin{aligned}
f'(t)&=2\int_\Omega\nabla(\partial_tu)\cdot\nabla u\,dx\\
&=2\left(-\int_\Omega(\partial_tu)\Delta u\,dx+\int_{\partial\Omega}\partial_tu\frac{\partial u}{\partial n}\,dS\right)\\
&=-2\int_\Omega|\partial_tu|^2\,dx\leq0。
\end{aligned}
$$

但 $f(0)=0$，且由定义 $f(t)\geq0$。因此对 $t\geq0$ 有 $f(t)\equiv0$。这说明对所有 $(t,x)$ 都有 $\nabla u(t,x)\equiv0$。由于 $\Omega$ 是连通的，$u(t,\cdot)$ 必须是 $\Omega$ 上的常数。又因为 $u(t,\cdot)\in C(\overline\Omega)$ 且 $u|_{\partial\Omega}=0$，所以 $u\equiv0$。证毕。 $\square$

如果域 $\Omega$ 无界，则必须增加额外条件才能保证唯一性。考虑 $\Omega=\mathbb R^d$。问题是：$u=0$ 是否是以下偏微分方程的唯一解？$$
\begin{cases}
\partial_tu=\Delta u,&t>0,\ x\in\mathbb R^d,\\
u(0,x)=0,&x\in\mathbb R^d。
\end{cases}
$$

为了使能量方法能够进行，需要 $\nabla u\in L^2(\mathbb R^d)$。一个较弱的条件是存在 $c>0$，使得$$|u(t,x)|\leq e^{c|x|^2},\qquad\forall t>0。$$这个增长条件是可选的，因为所谓的 Tychonov 解会说明缺少增长条件时唯一性不成立。（原文拼作 Tychonov，通常拼作 Tychonoff。）但这一结论的证明不能用能量方法完成。（原文此处使用 “optional”，并紧接着指出缺少增长条件时有反例，措辞疑有不一致；此处保留原意，不据此改写条件。）
