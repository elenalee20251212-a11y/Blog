---
title: PDE HW1 解答
date: 2026-10-29
tags:
category: mathematics/analysis-topology/pde-note
order: 20
---

# HW1 解答

题目见 [HW1](</D:/Vibe Coding/Book/pde/hw1 (1).pdf>)。以下“讲义”指 [PDE-note.pdf](</D:/Vibe Coding/Book/pde/PDE-note.pdf>)，“Evans”指 [Partial Differential Equations, Second Edition](</D:/Vibe Coding/Book/pde/Partial Differential Equations, Second Edition (Lawrence C. Evans) (z-library.sk, 1lib.sk, z-lib.sk).pdf>)。沿线函数值统一采用讲义的 $U$，特征线记为 $\eta(t)$，初始位置记为 $x_0$；第 6 题保留题目中的 $\xi$。

## 所用知识与方法

### 1. 散度定理

**出处**：讲义第 1.1.1 节，定理 1.1；Evans 第 C.2 节，定理 1。

设 $\Omega\subset\mathbb R^d$ 是边界分片 $C^1$ 的有界域，$F:\overline\Omega\to\mathbb R^d$ 为 $C^1$ 向量场，$\vec n$ 为外单位法向量，则$$\int_{\partial\Omega}F\cdot\vec n\,dS=\int_\Omega\nabla\cdot F\,dx。$$做题时选择 $F$，使所求边界被积函数等于 $F\cdot\vec n$。

### 2. 特征线法

**出处**：讲义第 2.1.1、2.2、2.3、2.4 节；Evans 第 3.2.2 节。$U(t)=u(t,\eta(t))$ 的记号采用讲义第 2.1.1、2.2 节。

考虑$$u_t+b(t,x,u)u_x=f(t,x,u)，\qquad u(0,x)=\varphi(x)。$$从 $x_0$ 出发，令 $\eta(0)=x_0$、$U(t)=u(t,\eta(t))$。由链式法则，$$\dot U=u_t(t,\eta)+\dot\eta\,u_x(t,\eta)。$$因此选择 $\dot\eta=b(t,\eta,U)$，便得到$$
\begin{aligned}
\dot\eta&=b(t,\eta,U)，&\eta(0)&=x_0，\\
\dot U&=f(t,\eta,U)，&U(0)&=\varphi(x_0)。
\end{aligned}
$$

**使用步骤**：解出 $\eta,U$，再由 $x=\eta(t)$ 反解 $x_0$，代回 $U(t)$ 得到 $u(t,x)$。若 $b$ 不依赖于 $u$，可先求 $\eta$ 再求 $U$；否则一般需要联立求解。讨论可逆性时，沿用讲义第 2.3 节的特征映射$$\Phi_t(x_0)=\eta(t)。$$局部光滑反解要求 $\Phi_t'(x_0)\ne0$；全空间求解还需保证映射一一对应且满射。

**局部存在唯一性**：若 $b,f$ 在初始点附近为 $C^1$，$\varphi$ 为 $C^1$，则初值问题在该点附近有唯一 $C^1$ 解，由上述构造给出。较大时间范围内仍须检查特征方程的存在区间和特征映射的可逆性。对应讲义第 2.3 节定理 2.1 的特征线构造，以及 Evans 第 3.2.4 节的局部存在理论。

### 3. 曲线上给定数据的情形

**出处**：Evans 第 3.2.2 节 (a)、第 3.2.3 节 (c)、第 3.2.4 节。

对 $\mathbf b\cdot Du+cu=0$、$u|_\Gamma=g$，从 $y\in\Gamma$ 出发，令 $\mathbf x(0)=y$、$U(s)=u(\mathbf x(s))$。取 $\dot{\mathbf x}=\mathbf b(\mathbf x)$，链式法则给出$$\dot U=Du(\mathbf x)\cdot\dot{\mathbf x}=\mathbf b(\mathbf x)\cdot Du(\mathbf x)=-c(\mathbf x)U，\qquad U(0)=g(y)。$$解出后，由目标点反求初始点和参数 $s$，便得到 $u$。这里将 Evans 的沿线函数值记号统一为 $U$。

**非特征条件及局部存在唯一性**：若 $\Gamma,\mathbf b,c,g$ 光滑，且 $\mathbf b\cdot\nu\ne0$，其中 $\nu$ 为初始曲面的单位法向量，则给定数据在该点附近确定唯一光滑解。几何上，这要求特征方向不与初始曲面相切。

## 第 1 题

**原题**：

[10 points] Let $\Omega\subset\mathbb R^n$ be a bounded domain with smooth boundary. Show that$$\int_{\partial\Omega}x_i n_j\,dS=\delta_{ij}|\Omega|,\qquad i,j=1,\ldots,n.$$

**解答**：

**所用知识**：散度定理，讲义第 1.1.1 节。

设 $\Omega\subset\mathbb R^n$ 为边界光滑的有界域。固定 $i,j$，取 $F(x)=x_i e_j$，则$$F\cdot\vec n=x_i n_j，\qquad\nabla\cdot F=\partial_{x_j}x_i=\delta_{ij}。$$所以$$\boxed{\int_{\partial\Omega}x_i n_j\,dS=\int_\Omega\delta_{ij}\,dx=\delta_{ij}|\Omega|。}$$

## 第 2 题

**原题**：

[10 points] Use the method of characteristics to solve the PDE:$$u_t+2u_x=4t,\qquad t>0,\ x\in\mathbb R,$$with initial condition$$u(0,x)=\sin x.$$

**解答**：

**所用方法**：特征线法，讲义第 2.1.1、2.3 节；Evans 第 2.1.2 节。

求解 $u_t+2u_x=4t$、$u(0,x)=\sin x$。令 $U(t)=u(t,\eta(t))$，则$$
\begin{aligned}
\dot\eta&=2，&\eta(0)&=x_0，\\
\dot U&=4t，&U(0)&=\sin x_0。
\end{aligned}
$$

积分得$$\eta(t)=x_0+2t，\qquad U(t)=\sin x_0+2t^2。$$由 $x=x_0+2t$ 得 $x_0=x-2t$，所以$$\boxed{u(t,x)=\sin(x-2t)+2t^2，\qquad t\geq0，\ x\in\mathbb R。}$$

## 第 3 题

**原题**：

[10 points] Use the method of characteristics to solve the PDE:$$u_t+xu_x=-u,\qquad t>0,\ x\in\mathbb R,$$with initial condition$$u(0,x)=x^2.$$

**解答**：

**所用方法**：特征线法，讲义第 2.2、2.3 节。

求解 $u_t+xu_x=-u$、$u(0,x)=x^2$。特征方程为$$
\begin{aligned}
\dot\eta&=\eta，&\eta(0)&=x_0，\\
\dot U&=-U，&U(0)&=x_0^2。
\end{aligned}
$$

解得$$\eta(t)=x_0e^t，\qquad U(t)=x_0^2e^{-t}。$$由 $x=x_0e^t$ 得 $x_0=xe^{-t}$，故$$\boxed{u(t,x)=x^2e^{-3t}，\qquad t\geq0，\ x\in\mathbb R。}$$

## 第 4 题

**原题**：

Consider the first-order PDE$$yu_x+xu_y=u,\qquad x,y\in\mathbb R,$$with data prescribed on the curve $\Gamma=\{(1,y):y>0\}$:$$u(1,y)=y,\qquad y>0.$$

**(a)** [10 points] Solve the characteristic system$$\frac{dx}{ds}=y,\qquad\frac{dy}{ds}=x,\qquad\bigl(x(0),y(0)\bigr)=(1,\eta).$$

**(b)** [10 points] Determine the region reached by the characteristics in the $(x,y)$-plane, and solve the equation in this region.

*Hint:* $x^2-y^2$ is invariant along the characteristics.

**[Total for Question 4: 20 points]**

**解答**：

**所用方法**：空间特征线法及非特征条件，Evans 第 3.2.2 节 (a)、第 3.2.3 节 (c)。

求解 $yu_x+xu_y=u$，数据为 $u(1,y)=y$、$y>0$。保留题目的初始参数 $\eta>0$，令 $U(s)=u(x(s),y(s))$。

**(a)** 特征方程为$$
\begin{aligned}
\dot x&=y，&x(0)&=1，\\
\dot y&=x，&y(0)&=\eta，\\
\dot U&=U，&U(0)&=\eta。
\end{aligned}
$$

利用 $(x+y)'=x+y$、$(x-y)'=-(x-y)$，得到$$x+y=(1+\eta)e^s，\qquad x-y=(1-\eta)e^{-s}，$$所以$$
\begin{aligned}
x(s)&=\cosh s+\eta\sinh s，\\
y(s)&=\sinh s+\eta\cosh s，\\
U(s)&=\eta e^s。
\end{aligned}
$$

**(b)** 沿特征线，$\frac d{ds}(x^2-y^2)=2xy-2yx=0$，故$$x^2-y^2=1-\eta^2<1，\qquad x+y=(1+\eta)e^s>0。$$反过来，若这两个不等式成立，则可唯一反解$$\eta=\sqrt{1-x^2+y^2}>0，\qquad s=\log\frac{x+y}{1+\eta}。$$它们满足 $(1+\eta)e^s=x+y$，并且$$ (1-\eta)e^{-s}=\frac{1-\eta^2}{x+y}=x-y，$$因此确实对应一条从初始曲线出发的特征线。故全部可达区域为$$\boxed{D=\{(x,y)\in\mathbb R^2:x+y>0，\ x^2-y^2<1\}。}$$这里按题目未限制的特征参数取 $s\in\mathbb R$。

将反解代入 $u=U(s)=\eta e^s$，得$$\boxed{u(x,y)=\frac{(x+y)\sqrt{1-x^2+y^2}}{1+\sqrt{1-x^2+y^2}}，\qquad(x,y)\in D。}$$初始曲线的法向量可取 $(1,0)$，特征方向为 $(\eta,1)$，二者内积为 $\eta>0$，满足非特征条件；上述全局反解也表明数据在 $D$ 内唯一确定该解。

## 第 5 题

**原题**：

[20 points] Consider the inviscid Burgers equation$$u_t+u\cdot u_x=0,\qquad t>0,\ x\in\mathbb R,$$With initial condition$$u(0,x)=1-x.$$

Find the largest time $t_c$ such that there is no intersection of characteristics on $[0,t_c)$, and find the classical solution for $t\in(0,t_c)$.

**解答**：

**所用方法**：Burgers 方程的特征线，讲义第 2.4.1 节；Evans 第 3.4.1 节 (a) 例 1。

对 $u_t+uu_x=0$、$u(0,x)=1-x$，令 $U(t)=u(t,\eta(t))$。取 $\dot\eta=U$，由链式法则，$$\dot U=u_t(t,\eta)+\dot\eta\,u_x(t,\eta)=u_t(t,\eta)+u(t,\eta)u_x(t,\eta)=0。$$于是联立求解$$
\begin{aligned}
\dot\eta&=U，&\eta(0)&=x_0，\\
\dot U&=0，&U(0)&=1-x_0。
\end{aligned}
$$

先由 $\dot U=0$ 得 $U(t)=1-x_0$，再积分 $\dot\eta=U$，得到$$\Phi_t(x_0)=\eta(t)=x_0+t(1-x_0)=t+(1-t)x_0。$$当 $0\leq t<1$ 时，$\Phi_t'(x_0)=1-t>0$，映射可逆；在 $t=1$ 时，所有初始点均被映到 $x=1$，特征线同时相交。因此$$\boxed{t_c=1。}$$在 $t<1$ 时反解 $x_0=(x-t)/(1-t)$，得$$\boxed{u(t,x)=1-x_0=\frac{1-x}{1-t}，\qquad0\leq t<1，\ x\in\mathbb R。}$$

## 第 6 题

**原题**：

Consider the damped inviscid Burgers equation$$u_t+uu_x+u=0,\qquad t>0,\ x\in\mathbb R.$$with initial condition$$u(0,x)=2\sin x.$$

**(a)** [10 points] Find the characteristic from every point $(0,\xi)$, $\xi\in\mathbb R$.

**(b)** [10 points] At any $t>0$, the map $\xi\mapsto x$ is implicit. From the implicit relation, compute $\partial x/\partial\xi$ and determine the first time $t_c$ where characteristics intersect. Find the values of $\xi$ at which the first characteristic crossing occurs.

*Hint:* for non-intersection you need $\partial x/\partial\xi>0$.

**(c)** [10 points] Explain what happens to $u_x$ as $t\to t_c^-$, even though $u$ itself remains bounded.

**[Total for Question 6: 30 points]**

**解答**：

**所用方法**：非线性特征方程组，讲义第 2.4 节；特征坐标的可逆性见 Evans 第 3.2.4 节。梯度公式在 (c) 中直接推导。

考虑 $u_t+uu_x+u=0$、$u(0,x)=2\sin x$。

**(a)** 从 $(0,\xi)$ 出发，令 $U(t)=u(t,\eta(t))$，则$$\dot\eta=U，\qquad\dot U=-U，\qquad\eta(0)=\xi，\quad U(0)=2\sin\xi。$$先解 $U$ 再积分 $\eta$，得到$$\boxed{U(t)=2e^{-t}\sin\xi，\qquad\eta(t)=\xi+2(1-e^{-t})\sin\xi。}$$因此 $x=\Phi_t(\xi)=\xi+2(1-e^{-t})\sin\xi$，并有 $u(t,\Phi_t(\xi))=2e^{-t}\sin\xi$。

**(b)** 对初始位置求导，$$\boxed{\frac{\partial x}{\partial\xi}=\Phi_t'(\xi)=1+2(1-e^{-t})\cos\xi。}$$其最小值为 $2e^{-t}-1$，故对所有 $\xi$ 均有 $\Phi_t'>0$ 当且仅当 $t<\log2$。此时 $|\Phi_t(\xi)-\xi|\leq2$，所以 $\Phi_t$ 严格递增且满射，可以唯一反解初始位置。首次退化的临界时间及初始位置为$$\boxed{t_c=\log2，\qquad\xi=(2k+1)\pi，\quad k\in\mathbb Z。}$$这些初始点满足 $\sin\xi=0$，对应的临界空间位置仍是 $x=(2k+1)\pi$。

严格说，$t=t_c$ 时 $\Phi_{t_c}(\xi)=\xi+\sin\xi$ 仍严格递增，但逆映射已不能保持 $C^1$；每个 $t>t_c$ 时 $\Phi_t'$ 都变号，才出现不同特征线实际相交。因此题目所求临界时间是实际相交时刻的下确界。

**(c)** 对 $u(t,\Phi_t(\xi))=2e^{-t}\sin\xi$ 关于 $\xi$ 求导，链式法则给出$$u_x(t,\Phi_t(\xi))\Phi_t'(\xi)=2e^{-t}\cos\xi，$$从而$$\boxed{u_x(t,\Phi_t(\xi))=\frac{2e^{-t}\cos\xi}{1+2(1-e^{-t})\cos\xi}。}$$沿 $\xi=(2k+1)\pi$ 对应的竖直特征线，有$$u_x(t,\xi)=-\frac{2e^{-t}}{2e^{-t}-1}\longrightarrow-\infty，\qquad t\uparrow\log2，$$而$$|u(t,x)|\leq2e^{-t}\leq2，\qquad0\leq t<t_c。$$所以解的值有界，但相邻特征线的间距因 $\Phi_t'\to0$ 被压缩，导致空间导数爆破。
