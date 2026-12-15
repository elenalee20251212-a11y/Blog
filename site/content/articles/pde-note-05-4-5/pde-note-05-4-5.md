---
title: Honor PDE 课程讲义 - 5.4-5.5 能量方法与分离变量
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 15
---

# 5.4 能量方法

考虑波动方程$$
\begin{cases}
\Box u=f，&(t,x)\in\Omega_T，\\
u=g，&(t,x)\in\partial_p\Omega_T，\\
u_t(0,x)=h(x)，&x\in\Omega。
\end{cases}
\tag{5.12}
$$

**定理 5.4**：方程（5.12）的经典解 $u\in C^2(\Omega_T)$ 是唯一的。

**证明**：设 $u_1,u_2$ 是两个解。令 $v=u_1-u_2$，则 $v$ 满足（5.12），其中 $f=g=h=0$。考虑能量$$e(t)=\frac12\int_\Omega\left(|v_t|^2+|\nabla v|^2\right)\,dx。$$则$$
\begin{aligned}
e'(t)
&=\int_\Omega(v_{tt}v_t+\nabla v_t\cdot\nabla v)\,dx\\
&=\int_\Omega\left((\Delta v)v_t-v_t\Delta v\right)\,dx
+\int_{\partial\Omega}\frac{\partial v}{\partial n}v_t\,dS\\
&=0。
\end{aligned}
$$

由于 $e(0)=0$ 且 $e(t)\geq0$，这说明 $e(t)\equiv0$。因此 $v\equiv0$。$\square$

使用精细化的能量形式，可以得到关于影响域的结果。固定 $(t_0,x_0)$，考虑锥$$C=\{(t,x):0\leq t\leq t_0,\ |x-x_0|\leq t_0-t\}。$$

**命题 5.5（影响域）**：如果 $u\in C^2$，$\Box u=0$，且 $u=u_t=0$ 于 $\{t=0\}\times B_{t_0}(x_0)$，则 $u\equiv0$ 于 $C$。

**证明**：令$$e(t)=\frac12\int_{B_{t_0-t}(x_0)} \left(|u_t(t,x)|^2+|\nabla u(t,x)|^2\right)\,dx。$$由余面积公式，$$
\begin{aligned}
e'(t)
&=\int_{B_{t_0-t}(x_0)}
\left(u_{tt}\cdot u_t+\nabla u\cdot\nabla u_t\right)\,dx\\
&\quad-\frac12\int_{\partial B_{t_0-t}(x_0)}
\left(|u_t|^2+|\nabla u|^2\right)\,dx\\
&=\int_{B_{t_0-t}(x_0)}u_t\cdot\Box u\,dx
+\int_{\partial B_{t_0-t}(x_0)}
\frac{\partial u}{\partial n}u_t\\
&\quad-\frac12\int_{\partial B_{t_0-t}(x_0)}
\left(|u_t|^2+|\nabla u|^2\right)\,dx\\
&=\int_{\partial B_{t_0-t}(x_0)}
\left[\frac{\partial u}{\partial n}u_t
-\frac12|u_t|^2+|\nabla u|^2\right]\\
&\leq0。
\end{aligned}
$$

（原文此处最后一项为 $+|\nabla u|^2$，且未带系数 $\frac12$；边界积分中还将积分测度写作 $dx$，并有未写出测度处，均照录。）

最后一行使用了$$\left|\frac{\partial u}{\partial n}u_t\right| \leq\frac12\left|\frac{\partial u}{\partial n}\right|^2 +\frac12|u_t|^2 \leq\frac12|\nabla u|^2+\frac12|u_t|^2。$$由于 $e(0)=0$，$e(t)\geq0$ 且 $e'(t)\leq0$，有 $e(t)\equiv0$。因此 $u\equiv0$ 于 $C$。$\square$

作为推论，得到能量估计。

**命题 5.6**：如果 $\Box u=f$，则$$e(t)\leq e^{t_0}\left[ \int_0^t\int_{B_{t_0-t}(x_0)}f^2(s,x)\,ds\,dx+e(0)\right]。$$（原文此处的积分微分次序为 $ds\,dx$，照录。）

**证明**：有$$e'(t) \leq\int_{B_{t_0-t}(x_0)}u_t(t,x)f(t,x)\,dx \leq\int_{B_{t_0-t}(x_0)}f^2(t,x)+e(t)。$$由格朗沃尔不等式即得结论。$\square$

# 5.5 分离变量

作为例子，求解区间 $[0,\pi]$ 上带有狄利克雷边界条件的波动方程：$$
\begin{cases}
u_{tt}-u_{xx}=0，&t>0,\ x\in(0,\pi)，\\
u(t,0)=u(t,\pi)=0，&t>0，\\
u(0,x)=\phi(x)，&x\in(0,\pi)，\\
u_t(0,x)=\psi(x)，&x\in(0,\pi)。
\end{cases}
\tag{5.13}
$$

令$$u(t,x)=\sum_{n=1}^{\infty}T_n(t)\sin(nx)，$$其中 $T_n$ 满足$$T_n''+n^2T_n=0，\qquad T_n=\phi_n，\qquad T_n'(0)=\psi_n，$$（原文此处未给 $T_n=\phi_n$ 标注自变量 $0$，照录。）

并且$$\phi_n=\frac2\pi\int_0^\pi\phi(x)\sin(ny)\,dy，\qquad \psi_n=\frac2\pi\int_0^\pi\psi(x)\sin(ny)\,dy。$$（原文在 $\phi_n$ 的积分中写作 $\phi(x)$，而积分变量为 $y$，照录。）

因此$$T_n(t)=\phi_n\cos(nt)+\psi_n\sin(nt)。$$（原文此式未出现通常由 $T_n'(0)=\psi_n$ 得到的 $1/n$ 因子，照录。）

还可以通过奇延拓和 $2\pi$-周期延拓，将方程化为 $\mathbb{R}^1$ 上的波动方程。令 $\Phi,\Psi$ 分别为 $\phi,\psi$ 的延拓。由定理 5.1，$$u(t,x) =\frac12\left[\Phi(t+x)+\Phi(t-x)\right] +\frac12\int_{x-t}^{x+t}\Psi(y)\,dy。$$可以验证$$\sum_{n=1}^{\infty}\phi_n\cos(nt)\sin(nx) =\sum_{n=1}^{\infty}\phi_n \left[\sin(n(t+x))-\sin(n(x-t))\right] =\Phi(t+x)-\Phi(t-x)，$$而 $\psi$ 项也有类似的恒等式。

（原文此处三角恒等式中没有 $\frac12$ 因子，照录。）

### 共振

在（5.13）中加入非齐次项，即$$u_{tt}-u_{xx}=f(t,x)，\qquad t>0,\ x\in(0,\pi)。$$为简单起见，还令 $\phi=\psi=0$。于是 $T_n$ 满足$$T_n''+n^2T_n(t)=f_n(t)，\qquad f_n(t)=\frac2\pi\int_0^\pi f(t,y)\sin(ny)\,dy。$$假设 $f(t,x)=e^{i\omega t}A(x)$，也就是说，外力随时间周期变化，频率为 $\omega$。于是$$T_n''(t)+n^2T_n(t)=A_n\sin(\omega t)。$$（原文前一句设 $f(t,x)=e^{i\omega t}A(x)$，此处却写 $A_n\sin(\omega t)$，照录。）

由 Duhamel 原理，$$
\begin{aligned}
T_n(t)
&=A_n\int_0^t\sin(\omega s)\sin(n(t-s))\,ds\\
&=\frac{A_n}{2}\int_0^t
\left[\cos(nt-(n+\omega)s)-\cos(nt-(n-\omega)s)\right]\,ds\\
&=
\begin{cases}
\displaystyle\frac{C_1}{n+\omega}+\frac{C_2}{n-\omega}，&n\neq\omega，\\[8pt]
\displaystyle\frac{tA_n}{2}+O(1)，&n=\omega。
\end{cases}
\end{aligned}
$$

（原文从方程 $T_n''+n^2T_n=A_n\sin(\omega t)$ 得出的 Duhamel 积分未出现通常的 $1/n$ 因子；此处仍按原文照录。）

特别地，当 $|\omega|=n$，即外力频率与系统的某个频率相同，且 $\omega\in\{1,2,3,\ldots\}$ 时，波动方程的解将随 $t\to\infty$ 趋于无穷大。这就是共振现象。特别地，波动方程没有最大值原理，因为其解不受初始数据和边界数据控制。
