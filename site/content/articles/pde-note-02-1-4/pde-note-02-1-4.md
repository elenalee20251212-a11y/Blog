---
title: Honor PDE 课程讲义 - 2.1-2.4 一阶输运方程与 Burgers 方程
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 2
---

# 2 一阶输运方程

本节研究一阶输运方程：$$
\begin{cases}
\partial_tu+b(t,x,u)\cdot\partial_xu=f(t,x,u),\\
u(0,x)=\varphi(x),
\end{cases}
\qquad u(t,x):\mathbb R_+\times\mathbb R\to\mathbb R
$$

## 2.1 特征线法

### 2.1.1 常数 $b$

设 $b(t,x,u)=V$ 为常数且 $f\equiv0$。方程变为$$\partial_tu+V\partial_xu=0，\qquad u(0,x)=\varphi(x)。$$设 $u$ 是一个解，并固定 $x_0\in\mathbb R$。引入 $U(t)=u(t,x_0+Vt)$，则$$\dot U(t)=\partial_tu(t,x_0+Vt)+V\partial_xu(t,x_0+Vt)=0。$$因此$$U(t)\equiv U(0)=u(0,x_0)=\varphi(x_0)，$$从而有$$u(t,x)=\varphi(x-Vt)。$$曲线 $\eta(t)=x_0+Vt$ 称为特征线（characteristics）。直观地说，初始数据 $\varphi$ 沿着这些曲线传播。

顺便指出，如果 $\varphi\in C^1$，则 $u=\varphi(x-Vt)\in C^{1,1}$ 是一个经典解。但即使 $\varphi\notin C^1$，这仍然是该偏微分方程唯一合理的解，尽管它不是经典解。从这个例子可以看出，即使对于非常简单的偏微分方程，处理非经典解也是不可避免的。

## 2.2 一个非齐次例子

考虑方程$$
\begin{cases}
\partial_tu+x\partial_xu=u+x,\\
u(0,x)=\varphi(x)。
\end{cases}\tag{2.2}
$$

我们寻找特征线 $\eta(t)$，使得$$U(t)=u\bigl(t,\eta(t)\bigr)$$满足一个简单的常微分方程。显然有$$\dot\eta(t)=\eta\quad\Longrightarrow\quad\eta(t)=C_1e^t。$$代入 $U$，得到$$\dot U(t)=U(t)+C_1e^t。$$这个常微分方程的一般解为$$U(t)=C_1te^t+C_2e^t。$$最后需要确定常数 $C_1,C_2$。由$$\eta(t)=C_1e^t=x，\qquad U(0)=C_2=\varphi(C_1) \quad\Longrightarrow\quad C_1=xe^{-t}，\qquad C_2=\varphi(xe^{-t})。$$因此偏微分方程的解为$$u=xt+\varphi(xe^{-t})e^t。$$直接计算即可验证它确实满足原方程。

## 2.3 一般线性情形

考虑一般的线性情形$$
\begin{cases}
\partial_tu+b(t,x)\partial_xu=f(t,x,u),\\
u(0,x)=\varphi(x)。
\end{cases}\tag{2.3}
$$

我们先陈述一个适定性结果。

**定理 2.1**：假设 $b\in C^{0,1}$，$\varphi\in C^1$，且 $f\in C^{0,1,1}$。则 (2.3) 存在唯一解。

**证明**：考虑特征线常微分方程$$\dot\eta(t)=b\bigl(t,\eta(t)\bigr)，\qquad\eta(0)=x_0。$$由于 $b$ 关于 $x$ 满足利普希茨条件，根据常微分方程的标准理论，对每个初始条件 $x_0$ 都存在唯一解。此外，解映射$$\Phi_t:x_0\longmapsto\eta(t;x_0)$$是 $\mathbb R$ 的 $C^1$-微分同胚，即 $\Phi_t$ 和 $\Phi_t^{-1}$ 都属于 $C^1$。事实上，$\Phi_t$ 满足常微分方程$$\frac{d}{dt}\Phi_t'=\partial_xb\bigl(t,\Phi(t)\bigr)\Phi_t'，\qquad\Phi_0'=1。$$令 $u_1,u_2$ 是偏微分方程的两个 $C^{1,1}$-解，并令$$w_i(t)=u_i\bigl(t,\eta(t)\bigr)，\qquad i=1,2。 \tag{2.4}$$则 $w_i$ 满足常微分方程$$\dot w_i(t)=f\bigl(t,\eta(t),w_i(t)\bigr)，\qquad w_i(0)=\varphi\bigl(\eta(0)\bigr)。\tag{2.5}$$由于上述常微分方程的解是唯一的，有 $w_1=w_2$。因此偏微分方程的解是唯一的。

对于解的存在性，令 $w(t;w_0)$ 表示以初值 $w_0$ 为初始条件的方程 (2.5) 的解。可以验证$$u(t,x)=w\bigl(t;\varphi(\Phi_t^{-1}(x))\bigr)$$是一个 $C^{1,1}$-函数，并且满足该偏微分方程。具体计算略去；对于具体方程，论证会更加直接。 $\square$

## 2.4 非线性方程

对于非线性输运方程，函数 $b=b(t,x,u)$ 也依赖于 $u$。此时我们必须联立求解关于 $\eta$ 和 $w$ 的常微分方程：$$
\begin{cases}
\dot\eta(t)=b(t,\eta,w),\\
\dot w(t)=f(t,\eta,w)。
\end{cases}
$$

### 2.4.1 Burgers 方程

Burgers 方程是最简单的非线性偏微分方程之一。先从齐次方程（$f\equiv0$）开始：$$\partial_tu+u\partial_xu=0，\qquad u(0,x)=\varphi(x)。$$特征线常微分方程组为$$\dot\eta(t)=w，\qquad\dot w(t)=0。$$第二个方程说明 $w$ 是常数，从而 $\eta$ 是线性函数：$\eta(t)=x_0+t\varphi(x_0)=x$。在物理上，这对应于没有外力 $f$ 时粒子以恒定速度运动。因此，代表粒子轨迹的特征线是直线。

为了确定 $(t,x)$ 处的速度场，可以找出到达点 $(t,x)$ 的粒子的出发点，并取回它的速度。

然而在非线性情形中，特征线可能相交，使得对应关系 $x\mapsto x_0$ 不再是一一对应的。如果多条特征线经过某一点 $(t,x)$，这意味着携带不同速度的粒子在 $(t,x)$ 处相遇，于是 $(t,x)$ 处的速度场无法确定。另一方面，可以验证，避免相交的充要条件是 $\varphi$ 递增；但在这种情况下，某些点 $(t,x)$ 可能没有任何特征线经过，同样会使速度场无法确定。下面通过两个例子说明如何解决这些问题。

**稀疏波解**（rarefaction solution） 假设初始条件为$$
\varphi(x)=
\begin{cases}
0,&x\leq0,\\
1,&x>0。
\end{cases}
$$

观察特征线可得$$
u(t,x)=
\begin{cases}
0,&x\leq0,\\
1,&x\geq t。
\end{cases}
$$

在区域 $0<x<t$ 内没有特征线，因此解没有被确定。下面尝试构造一个合理的解。注意到初始条件 $\varphi$ 本身已经不连续。我们不能期待所构造的解连续，但应当使不连续点尽可能少。一种可能的选择是$$
u(t,x)=
\begin{cases}
0,&x\leq kt,\\
1,&x>kt，
\end{cases}
$$

其中 $k\in(0,1)$。这个解只在直线 $x=kt$ 上不连续。

这些解合理吗？从可微性的角度看似乎合理：除了曲线 $x=kt$ 之外，函数连续可微且满足偏微分方程。但事实证明，这些是非物理解（non-physical）。

为了得到物理解，我们注意到根本问题在于初始条件不是 $C^1$ 的。不光滑函数只是一个纯粹的数学对象；我们应当把不连续函数 $\varphi$ 看作另一个在 $0$ 附近变化很突然的函数的理想化：$$
\varphi_\varepsilon(x)=
\begin{cases}
0,&x\leq0,\\
x/\varepsilon,&0\leq x\leq\varepsilon,\\
1,&x\geq\varepsilon。
\end{cases}
$$

其中 $\varepsilon$ 足够小，使得 $\varphi_\varepsilon$ 看起来像不连续函数。以初始条件 $\varphi_\varepsilon(x)$ 出发，可以验证特征线填满整个空间；令 $\varepsilon\to0$，得到原偏微分方程的另一个解$$
u(x)=
\begin{cases}
0,&x\leq0,\\
x/t,&0<x<t,\\
1,&x\geq t。
\end{cases}
$$

这就是所谓的稀疏波解。

**激波** 现在假设初始条件为$$
\varphi(x)=
\begin{cases}
1,&x<0,\\
0,&x\geq0。
\end{cases}
$$

由于 $\varphi(x)$ 不是递增的，特征线会相交。不难看出，对任意固定的 $k\in(0,1)$，以下函数都是解，并且奇异性只在曲线 $x=kt$ 上：$$
u(t,x)=
\begin{cases}
1,&x<kt,\\
0,&x\geq kt。
\end{cases}
$$

同样，并非所有的 $k$ 都对应物理解。先前对 $\varphi$ 做光滑化的技巧在这里不再奏效。为了确定正确的 $k$，需要理解碰撞的影响，而这个影响并没有被该方程很好地建模。

此处暂不深入理论，但指出两点。

首先，正确的方程光滑化方式是引入黏性项：$$\partial_tu+u\cdot\partial_xu=\varepsilon\partial_{xx}u。$$我们将看到，$\varepsilon\partial_{xx}u$ 的出现使得经典解的存在成为可能。添加项 $\partial_{xx}u$ 表示摩擦力；推导 Burgers 方程时忽略了这一项，但它能正确处理特征线相交，也就是粒子碰撞。令 $\varepsilon\to0$，就可能得到唯一的物理解。

其次，正确答案是 $k=1/2$。界面 $x=kt$ 称为激波；速度为 $0$ 和 $1$ 的粒子在这里相遇并粘在一起。本质上，根据动量守恒，激波以速度 $\frac12(1+0)=1/2$ 运动，这给出物理上正确的 $k$。

完整研究一阶输运方程需要深入理解二阶扩散方程。这应当成为下一节的一个很好的动机。
