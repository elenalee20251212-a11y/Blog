---
title: PDE HW2 解答
date: 2026-10-29
tags:
category: mathematics/analysis-topology/pde-note
order: 21
---

# HW2 解答

题目见 [HW2](</D:/Vibe Coding/Book/pde/hw2 (1).pdf>)。“讲义”指 [PDE-note.pdf](</D:/Vibe Coding/Book/pde/PDE-note.pdf>)。采用讲义定义 3.2 的 Fourier 变换约定；第 3、4 题取 $a>0$。

## 所用知识与方法

### 1. 热方程与分部积分

**出处**：Evans 第 C.2 节定理 2（多元分部积分）；讲义第 1.1.4 节引理 1.3（Green 公式）、第 3.2.3 节（热方程）。

**多元分部积分公式（直接引用）**：设 $\Omega\subset\mathbb R^d$ 为边界 $C^1$ 的有界域，$f,g\in C^1(\overline\Omega)$，$\vec n=(n_1,\ldots,n_d)$ 为外单位法向量，则对每个 $i$，$$\int_\Omega f\,\partial_{x_i}g\,dx=\int_{\partial\Omega}fg\,n_i\,dS-\int_\Omega g\,\partial_{x_i}f\,dx。$$这就是散度定理取向量场 $F=fg\,e_i$ 得到的公式。边界项必须保留，除非另行证明它为零。

**应用到本题**：固定 $t$，先在球 $B_R=B_R(0)$ 内使用公式。取 $f=\psi$、$g=\partial_{x_i}u$，再取 $f=\partial_{x_i}\psi$、$g=u$，连续分部积分两次并对 $i$ 求和，得到$$\int_{B_R}\psi\Delta u\,dx=\int_{B_R}u\Delta\psi\,dx+\int_{\partial B_R}(\psi\nabla u-u\nabla\psi)\cdot\vec n\,dS。$$这也正是讲义第 1.1.4 节的 Green 公式。

对于本题的 $\psi=1$ 或 $|x|^2$，在 $\partial B_R$ 上有 $|\psi|\leq CR^2$、$|\nabla\psi|\leq CR$（$R\geq1$）。题设的快速衰减给出 $|u|+|\nabla u|\leq C_NR^{-N}$，而球面的面积为 $C_dR^{d-1}$，因此$$\left|\int_{\partial B_R}(\psi\nabla u-u\nabla\psi)\cdot\vec n\,dS\right|\leq C_N\bigl(R^{d+1-N}+R^{d-N}\bigr)\longrightarrow0。$$这里可选 $N>d+2$；同样的衰减也保证体积分收敛。令 $R\to\infty$，才得到全空间公式$$\int_{\mathbb R^d}\psi\Delta u\,dx=\int_{\mathbb R^d}u\Delta\psi\,dx。$$

第 1 题还明确允许积分号下求导。因此，结合 $u_t=\Delta u$，可用的矩公式为$$\frac d{dt}\int_{\mathbb R^d}\psi u\,dx=\int_{\mathbb R^d}\psi\Delta u\,dx=\int_{\mathbb R^d}u\Delta\psi\,dx，\qquad\psi=1,|x|^2。$$

### 2. Fourier 变换与卷积

**出处**：讲义第 3.2 节定义 3.2、第 3.2.1 节的卷积定义。

统一采用$$\widehat f(\xi)=\int_{\mathbb R^d}e^{-2\pi i\xi\cdot x}f(x)\,dx，\qquad(f*g)(x)=\int_{\mathbb R^d}f(x-y)g(y)\,dy。$$计算 Fourier 变换时直接代入定义；遇到旋转或缩放，先换元，保留指数中的 $2\pi$ 和体积元的因子。

### 3. Young 卷积不等式

**出处**：HW2 第 5 题题干允许直接使用一般形式；讲义第 3.2.1 节引理 3.3 给出 $L^1$ 特例。

**Young 卷积不等式（直接引用）**：若 $1\leq p,q,r\leq\infty$，且 $1+1/r=1/p+1/q$，则$$\|f*g\|_{L^r}\leq\|f\|_{L^p}\|g\|_{L^q}。$$约定 $1/\infty=0$。第 5 题先计算热核的 $L^r$ 范数，再按输入、输出指数选择 $r$。

## 第 1 题

**原题**：

Let $u\in\mathcal C\bigl((0,\infty)\times\mathbb R^d\bigr)\cap\mathcal C^\infty\bigl([0,\infty)\times\mathbb R^d\bigr)$ be a classical solution to the heat equation, with initial condition satisfying$$\int_{\mathbb R^d}u_0(x)\,dx=1.$$

In this problem you may assume that all derivatives of $u$ decays rapidly:$$\sup_{x\in\mathbb R^d}|x|^m\bigl|\partial_t^\alpha\partial_{x_1}^{\beta_1}\cdots\partial_{x_d}^{\beta_d}u(t,x)\bigr|\leq C_{m,\alpha,\beta,t},\qquad\forall m,\alpha,\beta,t.$$so differentiation under the integral sign and all integration by parts can be justified.

Let$$M_k(t)=\int_{\mathbb R^d}|x|^k u(t,x)\,dx,\qquad k\geq0.$$

**(a)** [5 points] By differentiating $M_0(t)$ in $t$, show that $M_0(t)\equiv1$.

**(b)** [5 points] Show that $M_2(t)=M_2(0)+2dt$.

*Remark:* this can be interpreted as the root-mean-square displacement of the diffusion particle is $O(\sqrt t)$.

**解答**：

**所用方法**：前述矩的微分与两次分部积分；讲义第 1.1.4、3.2.3 节。

按题设，$u_t=\Delta u$、$u(0,x)=u_0(x)$，且 $\int_{\mathbb R^d}u_0\,dx=1$。记$$M_k(t)=\int_{\mathbb R^d}|x|^ku(t,x)\,dx。$$

**(a)** 取 $\psi=1$，得到$$M_0'(t)=\int_{\mathbb R^d}\Delta u\,dx=\int_{\mathbb R^d}u\Delta1\,dx=0。$$结合 $M_0(0)=1$，有$$\boxed{M_0(t)=1。}$$

**(b)** 取 $\psi=|x|^2$。因为 $\Delta|x|^2=2d$，所以$$M_2'(t)=\int_{\mathbb R^d}|x|^2\Delta u\,dx=2d\int_{\mathbb R^d}u\,dx=2d。$$从 $0$ 积分到 $t$，得到$$\boxed{M_2(t)=M_2(0)+2dt。}$$

## 第 2 题

**原题**：

[10 points] Let $u\in\mathcal C_c(\mathbb R^d)$ with $u\geq0$ and $u\not\equiv0$. Let $\rho\in L^1(\mathbb R^d)\cap\mathcal C(\mathbb R^d)$ with $\rho>0$. Show that$$(\rho*u)(x)>0,\qquad\forall x\in\mathbb R^d.$$

*Remark:* in particular, $\rho=G_t$ satisfies the hypothesis, and this means that heat equation has infinite speed of propagation.

**解答**：

**所用知识**：卷积定义，讲义第 3.2.1 节；连续函数在一点为正，则在该点的一个邻域内有正下界。

设 $u\in C_c(\mathbb R^d)$、$u\geq0$、$u\not\equiv0$，且 $\rho\in L^1(\mathbb R^d)\cap C(\mathbb R^d)$、$\rho>0$。先由$$\int_{\mathbb R^d}|\rho(x-y)u(y)|\,dy\leq\|u\|_{L^\infty}\|\rho\|_{L^1}<\infty$$知卷积对每个 $x$ 都有定义。

取 $y_0$ 使 $u(y_0)>0$。由连续性，可取 $r,c>0$，使 $u(y)\geq c$ 于 $\overline{B_r(y_0)}$。固定任意 $x$，由 $\rho$ 连续且处处为正，$$m_x:=\min_{y\in\overline{B_r(y_0)}}\rho(x-y)>0。$$因此$$\boxed{(\rho*u)(x)\geq\int_{B_r(y_0)}\rho(x-y)u(y)\,dy\geq m_xc\,|B_r(y_0)|>0。}$$特别地，热核 $G_t$ 在 $t>0$ 时处处为正，故非零、非负的紧支集初值在任意正时刻都会产生全空间上为正的温度分布。

## 第 3 题

**原题**：

[5 points] Let $f(x)=\mathbb{1}_{[-a,a]}(x)$ where $a>0$. Compute $\widehat f(\xi)$.

**解答**：

**所用方法**：Fourier 变换定义，讲义第 3.2 节定义 3.2。

对 $f(x)=\mathbf1_{[-a,a]}(x)$，当 $\xi\ne0$ 时，$$\widehat f(\xi)=\int_{-a}^ae^{-2\pi i\xi x}\,dx=\frac{e^{-2\pi i\xi a}-e^{2\pi i\xi a}}{-2\pi i\xi}=\frac{\sin(2\pi a\xi)}{\pi\xi}。$$在 $\xi=0$ 时，直接积分得 $\widehat f(0)=2a$。所以$$\boxed{\widehat f(\xi)=\begin{cases}\dfrac{\sin(2\pi a\xi)}{\pi\xi},&\xi\ne0,\\2a,&\xi=0。\end{cases}}$$

## 第 4 题

**原题**：

**(a)** [2 points] Let $f(x)=e^{-a|x|}$, $x\in\mathbb R$. Compute $\widehat f(\xi)$.

Next we consider $f(x)=e^{-a|x|}$, $x\in\mathbb R^3$. Here, $|x|:=\sqrt{x_1^2+x_2^2+x_3^2}$ is the Euclidean norm.

**(b)** [3 points] Use the radial symmetry of $f$ to show that $\widehat f(\xi)$ is also radially symmetric, that is, a function of $|\xi|$.

**(c)** [10 points] Let $\xi=(0,0,\rho)$ where $\rho=|\xi|$. Using spherical coordinates, show that$$\widehat f(\xi)=2\pi\int_0^\infty r^2e^{-ar}\int_0^\pi e^{-2\pi i\rho r\cos\theta}\sin\theta\,d\theta\,dr.$$

Evaluate the two integrals and conclude that$$\widehat f(\xi)=\frac{8\pi a}{\bigl(a^2+4\pi^2|\xi|^2\bigr)^2}.$$

**解答**：

**所用方法**：讲义第 3.2 节定义 3.2；(a) 将积分拆成两个半轴，(b) 作正交换元，(c) 作球坐标换元，再用分部积分计算径向积分。

**(a)** 在一维中，$f(x)=e^{-a|x|}$。由于 $a>0$，$$
\begin{aligned}
\widehat f(\xi)
&=\int_0^\infty e^{-(a+2\pi i\xi)x}\,dx+\int_0^\infty e^{-(a-2\pi i\xi)x}\,dx\\
&=\frac1{a+2\pi i\xi}+\frac1{a-2\pi i\xi}
=\boxed{\frac{2a}{a^2+4\pi^2\xi^2}}。
\end{aligned}
$$

**(b)** 在三维中取任意正交矩阵 $R$。令 $x=Ry$，则 $dx=dy$、$|Ry|=|y|$，从而$$\widehat f(R\xi)=\int_{\mathbb R^3}e^{-2\pi i(R\xi)\cdot(Ry)}e^{-a|Ry|}\,dy=\int_{\mathbb R^3}e^{-2\pi i\xi\cdot y}e^{-a|y|}\,dy=\widehat f(\xi)。$$任意两个长度相同的向量都可由正交变换联系，所以 $\widehat f$ 只依赖于 $|\xi|$。

**(c)** 由 (b)，可取 $\xi=(0,0,\rho)$，其中 $\rho=|\xi|$。球坐标为$$x=r(\sin\theta\cos\phi,\sin\theta\sin\phi,\cos\theta)，\qquad dx=r^2\sin\theta\,dr\,d\theta\,d\phi。$$于是 $\xi\cdot x=\rho r\cos\theta$，先对 $\phi\in[0,2\pi]$ 积分，得到题目要求的公式$$\widehat f(\xi)=2\pi\int_0^\infty r^2e^{-ar}\int_0^\pi e^{-2\pi i\rho r\cos\theta}\sin\theta\,d\theta\,dr。$$当 $\rho>0$ 时，令 $z=\cos\theta$，角向积分为$$\int_0^\pi e^{-2\pi i\rho r\cos\theta}\sin\theta\,d\theta=\int_{-1}^1e^{-2\pi i\rho rz}\,dz=\frac{\sin(2\pi\rho r)}{\pi\rho r}。$$因此$$\widehat f(\xi)=\frac2\rho\int_0^\infty re^{-ar}\sin(2\pi\rho r)\,dr。$$为计算最后的积分，记 $b=2\pi\rho$。一次分部积分给出$$\int_0^\infty re^{-(a-ib)r}\,dr=\frac1{a-ib}\int_0^\infty e^{-(a-ib)r}\,dr=\frac1{(a-ib)^2}。$$取虚部，得到$$\int_0^\infty re^{-ar}\sin(br)\,dr=\operatorname{Im}\frac{(a+ib)^2}{(a^2+b^2)^2}=\frac{2ab}{(a^2+b^2)^2}。$$代回即得$$\boxed{\widehat f(\xi)=\frac{8\pi a}{(a^2+4\pi^2|\xi|^2)^2}。}$$在 $\rho=0$ 时，直接由球坐标积分得到 $\widehat f(0)=4\pi\int_0^\infty r^2e^{-ar}\,dr=8\pi/a^3$，也符合该公式。

## 第 5 题

**原题**：

In this problem you can use the Young’s inequality$$\|f*g\|_{L^r}\leq\|f\|_{L^p}\|g\|_{L^q},\qquad\frac1r+1=\frac1p+\frac1q,\qquad p,q,r\in[1,\infty].$$

Recall the 1D heat kernel $G_t(x)=\frac1{\sqrt{4\pi t}}e^{-x^2/(4t)}$. Let $u(t,x)=(G_t*u_0)(x)$.

**(a)** [5 points] Show that$$\|G_t\|_{L^p}=C_p t^{-\frac12(1-1/p)},\qquad p\in[1,\infty].$$

**(b)** [5 points] For $1\leq p\leq q\leq\infty$, find the exponent $\beta\geq0$ such that$$\|u(t)\|_{L^q}\leq Ct^{-\beta}\|u_0\|_{L^p}.$$

For which $p,q$ is $\beta>0$?

**解答**：

**所用方法**：热核的缩放与 $L^p$ 范数的换元；讲义第 3.2.3、3.2.4 节。卷积估计直接用题干的 Young 不等式。

题设为一维热核$$G_t(x)=\frac1{\sqrt{4\pi t}}e^{-x^2/(4t)}，\qquad u(t)=G_t*u_0，\qquad t>0。$$

**(a)** 先写出缩放关系$$G_t(x)=t^{-1/2}G_1(x/\sqrt t)。$$当 $1\leq p<\infty$ 时，令 $y=x/\sqrt t$，则$$\|G_t\|_{L^p}^p=t^{-p/2}\int_{\mathbb R}|G_1(x/\sqrt t)|^p\,dx=t^{-(p-1)/2}\|G_1\|_{L^p}^p。$$开 $p$ 次方，得到$$\boxed{\|G_t\|_{L^p}=C_p\,t^{-\frac12(1-1/p)}，\qquad C_p=\|G_1\|_{L^p}。}$$端点 $p=\infty$ 时，$$\|G_t\|_{L^\infty}=G_t(0)=\frac1{\sqrt{4\pi}}t^{-1/2}，$$所以同一个缩放公式对所有 $p\in[1,\infty]$ 成立。

**(b)** 给定 $1\leq p\leq q\leq\infty$，选取 $r\in[1,\infty]$，使$$1+\frac1q=\frac1r+\frac1p，\qquad\text{即 }\frac1r=1+\frac1q-\frac1p。$$由 Young 不等式和 (a)，$$
\begin{aligned}
\|u(t)\|_{L^q}
&\leq\|G_t\|_{L^r}\|u_0\|_{L^p}\\
&\leq C_r\,t^{-\frac12(1-1/r)}\|u_0\|_{L^p}
=C_r\,t^{-\frac12(1/p-1/q)}\|u_0\|_{L^p}。
\end{aligned}
$$

因此$$\boxed{\beta=\frac12\left(\frac1p-\frac1q\right)。}$$它为正当且仅当 $p<q$；$p=q$ 时 $\beta=0$。
